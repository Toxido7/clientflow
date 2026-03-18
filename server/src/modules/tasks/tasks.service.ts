import { Prisma } from "@prisma/client";
import { db } from "../../config/db.js";
import type { AuthUser } from "../../types/auth.js";
import { AppError } from "../../utils/app-error.js";
import { activityService } from "../activity/activity.service.js";
import type { TaskListFilters } from "./tasks.types.js";

const taskInclude = {
  assignedTo: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
  createdBy: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
  client: {
    select: {
      id: true,
      fullName: true,
      company: true,
      status: true,
    },
  },
} satisfies Prisma.TaskInclude;

type CreateTaskInput = {
  title: string;
  description?: string;
  status: "TODO" | "IN_PROGRESS" | "DONE" | "OVERDUE";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  dueDate?: string;
  clientId: string;
  assignedToId?: string;
};

type UpdateTaskInput = {
  title?: string;
  description?: string | null;
  status?: "TODO" | "IN_PROGRESS" | "DONE" | "OVERDUE";
  priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  dueDate?: string | null;
  clientId?: string;
  assignedToId?: string | null;
};

function normalizeTaskInput<T extends Record<string, unknown>>(input: T) {
  return Object.fromEntries(Object.entries(input).filter(([, value]) => value !== undefined)) as Partial<T>;
}

function toDateOrUndefined(value?: string) {
  return value ? new Date(value) : undefined;
}

function getPresentationStatus(task: { status: string; dueDate: Date | null }) {
  if (task.status !== "DONE" && task.dueDate && task.dueDate.getTime() < Date.now()) {
    return "OVERDUE" as const;
  }

  return task.status as "TODO" | "IN_PROGRESS" | "DONE" | "OVERDUE";
}

function mapTaskPresentation<T extends { status: string; dueDate: Date | null }>(task: T) {
  return {
    ...task,
    status: getPresentationStatus(task),
  };
}

async function ensureClientExists(clientId: string) {
  const client = await db.client.findUnique({
    where: { id: clientId },
    select: { id: true },
  });

  if (!client) {
    throw new AppError("Related client not found", 404, "TASK_CLIENT_NOT_FOUND");
  }
}

async function ensureAssignedUserExists(assignedToId?: string) {
  if (!assignedToId) {
    return;
  }

  const user = await db.user.findUnique({
    where: { id: assignedToId },
    select: { id: true, isActive: true },
  });

  if (!user) {
    throw new AppError("Assigned user not found", 404, "TASK_ASSIGNEE_NOT_FOUND");
  }

  if (!user.isActive) {
    throw new AppError("Assigned user is inactive", 400, "TASK_ASSIGNEE_INACTIVE");
  }
}

export const tasksService = {
  list: async (filters: TaskListFilters) => {
    const search = filters.search?.trim();
    const whereClauses: Prisma.TaskWhereInput[] = [];

    if (filters.priority) {
      whereClauses.push({ priority: filters.priority });
    }

    if (filters.assignedToId) {
      whereClauses.push({ assignedToId: filters.assignedToId });
    }

    if (filters.clientId) {
      whereClauses.push({ clientId: filters.clientId });
    }

    if (filters.status === "OVERDUE") {
      whereClauses.push({
        OR: [
          {
            dueDate: { lt: new Date() },
            status: { not: "DONE" },
          },
          { status: "OVERDUE" },
        ],
      });
    } else if (filters.status) {
      whereClauses.push({ status: filters.status });
    }

    if (search) {
      whereClauses.push({
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ],
      });
    }

    const tasks = await db.task.findMany({
      where: whereClauses.length > 0 ? { AND: whereClauses } : undefined,
      include: taskInclude,
      orderBy: {
        createdAt: "desc",
      },
    });

    return tasks.map(mapTaskPresentation);
  },
  getById: async (id: string) => {
    const task = await db.task.findUnique({
      where: { id },
      include: taskInclude,
    });

    if (!task) {
      throw new AppError("Task not found", 404, "TASK_NOT_FOUND");
    }

    return mapTaskPresentation(task);
  },
  create: async (input: CreateTaskInput, authUser: AuthUser) => {
    await Promise.all([ensureClientExists(input.clientId), ensureAssignedUserExists(input.assignedToId)]);

    const task = await db.task.create({
      data: {
        ...(normalizeTaskInput({
          title: input.title,
          description: input.description,
          status: input.status,
          priority: input.priority,
          dueDate: toDateOrUndefined(input.dueDate),
          clientId: input.clientId,
          assignedToId: input.assignedToId,
        }) as CreateTaskInput),
        createdById: authUser.id,
      },
      include: taskInclude,
    });

    await activityService.createLog({
      action: "TASK_CREATED",
      entityType: "TASK",
      entityId: task.id,
      message: `Created task ${task.title}`,
      userId: authUser.id,
    });

    if (task.assignedToId) {
      await activityService.createLog({
        action: "TASK_ASSIGNED",
        entityType: "TASK",
        entityId: task.id,
        message: `Assigned task ${task.title}`,
        userId: authUser.id,
      });
    }

    return mapTaskPresentation(task);
  },
  update: async (id: string, input: UpdateTaskInput, authUser: AuthUser) => {
    const existingTask = await db.task.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        status: true,
        assignedToId: true,
      },
    });

    if (!existingTask) {
      throw new AppError("Task not found", 404, "TASK_NOT_FOUND");
    }

    await Promise.all([
      input.clientId ? ensureClientExists(input.clientId) : Promise.resolve(),
      ensureAssignedUserExists(input.assignedToId ?? undefined),
    ]);

    const task = await db.task.update({
      where: { id },
      data: normalizeTaskInput({
        title: input.title,
        description: input.description,
        status: input.status,
        priority: input.priority,
        dueDate: input.dueDate === undefined ? undefined : input.dueDate === null ? null : toDateOrUndefined(input.dueDate),
        clientId: input.clientId,
        assignedToId: input.assignedToId,
      }),
      include: taskInclude,
    });

    await activityService.createLog({
      action: "TASK_UPDATED",
      entityType: "TASK",
      entityId: task.id,
      message: `Updated task ${task.title}`,
      userId: authUser.id,
    });

    if (input.status && input.status !== existingTask.status) {
      await activityService.createLog({
        action: "TASK_STATUS_CHANGED",
        entityType: "TASK",
        entityId: task.id,
        message: `Changed task ${task.title} status from ${existingTask.status} to ${input.status}`,
        userId: authUser.id,
      });
    }

    if (input.assignedToId !== undefined && input.assignedToId !== existingTask.assignedToId) {
      await activityService.createLog({
        action: "TASK_REASSIGNED",
        entityType: "TASK",
        entityId: task.id,
        message: task.assignedToId ? `Reassigned task ${task.title}` : `Unassigned task ${task.title}`,
        userId: authUser.id,
      });
    }

    return mapTaskPresentation(task);
  },
  remove: async (id: string, authUser: AuthUser) => {
    const existingTask = await db.task.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
      },
    });

    if (!existingTask) {
      throw new AppError("Task not found", 404, "TASK_NOT_FOUND");
    }

    await db.task.delete({
      where: { id },
    });

    await activityService.createLog({
      action: "TASK_DELETED",
      entityType: "TASK",
      entityId: existingTask.id,
      message: `Deleted task ${existingTask.title}`,
      userId: authUser.id,
    });
  },
};
