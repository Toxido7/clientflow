import { db } from "../../config/db.js";
import { activityService } from "../activity/activity.service.js";

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

function formatMonthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "2-digit",
  }).format(date);
}

export const dashboardService = {
  getStats: async () => {
    const now = new Date();
    const currentMonth = startOfMonth(now);
    const monthStarts = Array.from({ length: 6 }, (_, index) => addMonths(currentMonth, index - 5));

    const [totalClients, activeClients, totalTasks, completedTasks, overdueTasks, pendingTasks, tasksByStatusRaw, monthlyNewClients] =
      await Promise.all([
        db.client.count(),
        db.client.count({ where: { status: "ACTIVE" } }),
        db.task.count(),
        db.task.count({ where: { status: "DONE" } }),
        db.task.count({
          where: {
            dueDate: { lt: now },
            status: { not: "DONE" },
          },
        }),
        db.task.count({
          where: {
            status: { in: ["TODO", "IN_PROGRESS"] },
          },
        }),
        db.task.findMany({
          select: {
            status: true,
            dueDate: true,
          },
        }),
        Promise.all(
          monthStarts.map(async (monthStart, index) => {
            const nextMonth = monthStarts[index + 1] ?? addMonths(monthStart, 1);
            const count = await db.client.count({
              where: {
                createdAt: {
                  gte: monthStart,
                  lt: nextMonth,
                },
              },
            });

            return {
              month: formatMonthLabel(monthStart),
              count,
            };
          }),
        ),
      ]);

    const tasksByStatusMap = {
      TODO: 0,
      IN_PROGRESS: 0,
      DONE: 0,
      OVERDUE: 0,
    };

    tasksByStatusRaw.forEach((task) => {
      if (task.status !== "DONE" && task.dueDate && task.dueDate.getTime() < now.getTime()) {
        tasksByStatusMap.OVERDUE += 1;
        return;
      }

      tasksByStatusMap[task.status] += 1;
    });

    return {
      totalClients,
      activeClients,
      pendingTasks,
      completedTasks,
      overdueTasks,
      totalTasks,
      tasksByStatus: Object.entries(tasksByStatusMap).map(([status, count]) => ({
        status,
        count,
      })),
      monthlyNewClients,
    };
  },
  getRecentActivity: async ({ limit = 8 }: { limit?: number } = {}) => {
    return activityService.list({ limit });
  },
};
