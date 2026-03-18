import { Prisma } from "@prisma/client";
import { db } from "../../config/db.js";
import { AppError } from "../../utils/app-error.js";
import { activityService } from "../activity/activity.service.js";
import type { AuthUser } from "../../types/auth.js";
import type { ClientListFilters } from "./clients.types.js";

const clientInclude = {
  createdBy: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
  assignedUser: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
  _count: {
    select: {
      tasks: true,
    },
  },
} satisfies Prisma.ClientInclude;

type CreateClientInput = {
  fullName: string;
  company?: string;
  email?: string;
  phone?: string;
  country?: string;
  status: "LEAD" | "ACTIVE" | "INACTIVE" | "VIP";
  notes?: string;
  assignedUserId?: string;
};

type UpdateClientInput = Partial<CreateClientInput>;

async function ensureAssignedUserExists(assignedUserId?: string) {
  if (!assignedUserId) {
    return;
  }

  const assignedUser = await db.user.findUnique({
    where: {
      id: assignedUserId,
    },
    select: {
      id: true,
      isActive: true,
    },
  });

  if (!assignedUser) {
    throw new AppError("Assigned user not found", 404, "ASSIGNED_USER_NOT_FOUND");
  }

  if (!assignedUser.isActive) {
    throw new AppError("Assigned user is inactive", 400, "ASSIGNED_USER_INACTIVE");
  }
}

function normalizeClientInput<T extends Record<string, unknown>>(input: T) {
  return Object.fromEntries(Object.entries(input).filter(([, value]) => value !== undefined)) as Partial<T>;
}

export const clientsService = {
  list: async (filters: ClientListFilters) => {
    const search = filters.search?.trim();
    const clients = await db.client.findMany({
      where: {
        status: filters.status,
        ...(search
          ? {
              OR: [
                { fullName: { contains: search, mode: "insensitive" } },
                { company: { contains: search, mode: "insensitive" } },
                { email: { contains: search, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      include: clientInclude,
      orderBy: {
        createdAt: "desc",
      },
    });

    return clients;
  },
  getById: async (id: string) => {
    const client = await db.client.findUnique({
      where: { id },
      include: clientInclude,
    });

    if (!client) {
      throw new AppError("Client not found", 404, "CLIENT_NOT_FOUND");
    }

    return client;
  },
  create: async (input: CreateClientInput, authUser: AuthUser) => {
    await ensureAssignedUserExists(input.assignedUserId);

    try {
      const client = await db.client.create({
        data: {
          ...(normalizeClientInput(input) as CreateClientInput),
          createdById: authUser.id,
        },
        include: clientInclude,
      });

      await activityService.createLog({
        action: "CLIENT_CREATED",
        entityType: "CLIENT",
        entityId: client.id,
        message: `Created client ${client.fullName}`,
        userId: authUser.id,
      });

      return client;
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
        throw new AppError("A client with this email already exists", 409, "CLIENT_EMAIL_TAKEN");
      }

      throw error;
    }
  },
  update: async (id: string, input: UpdateClientInput, authUser: AuthUser) => {
    const existingClient = await db.client.findUnique({
      where: { id },
      select: {
        id: true,
        fullName: true,
        status: true,
      },
    });

    if (!existingClient) {
      throw new AppError("Client not found", 404, "CLIENT_NOT_FOUND");
    }

    await ensureAssignedUserExists(input.assignedUserId);

    try {
      const client = await db.client.update({
        where: { id },
        data: normalizeClientInput(input),
        include: clientInclude,
      });

      await activityService.createLog({
        action: "CLIENT_UPDATED",
        entityType: "CLIENT",
        entityId: client.id,
        message: `Updated client ${client.fullName}`,
        userId: authUser.id,
      });

      if (input.status && input.status !== existingClient.status) {
        await activityService.createLog({
          action: "CLIENT_STATUS_CHANGED",
          entityType: "CLIENT",
          entityId: client.id,
          message: `Changed client ${client.fullName} status from ${existingClient.status} to ${input.status}`,
          userId: authUser.id,
        });
      }

      return client;
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
        throw new AppError("A client with this email already exists", 409, "CLIENT_EMAIL_TAKEN");
      }

      throw error;
    }
  },
  remove: async (id: string, authUser: AuthUser) => {
    const existingClient = await db.client.findUnique({
      where: { id },
      select: {
        id: true,
        fullName: true,
      },
    });

    if (!existingClient) {
      throw new AppError("Client not found", 404, "CLIENT_NOT_FOUND");
    }

    await db.client.delete({
      where: { id },
    });

    await activityService.createLog({
      action: "CLIENT_DELETED",
      entityType: "CLIENT",
      entityId: existingClient.id,
      message: `Deleted client ${existingClient.fullName}`,
      userId: authUser.id,
    });
  },
};
