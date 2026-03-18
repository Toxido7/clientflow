import bcrypt from "bcryptjs";
import { db } from "../../config/db.js";
import type { AuthUser } from "../../types/auth.js";
import { AppError } from "../../utils/app-error.js";
import { activityService } from "../activity/activity.service.js";
import type { UserListFilters } from "./users.types.js";

const userSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
  _count: {
    select: {
      assignedClients: true,
      assignedTasks: true,
    },
  },
} as const;

const currentUserSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
} as const;

export const usersService = {
  list: async (filters: UserListFilters) => {
    const search = filters.search?.trim();

    return db.user.findMany({
      where: {
        ...(filters.role ? { role: filters.role } : {}),
        ...(filters.isActive !== undefined ? { isActive: filters.isActive } : {}),
        ...(search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" } },
                { email: { contains: search, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      select: userSelect,
      orderBy: {
        createdAt: "desc",
      },
    });
  },
  getById: async (id: string, authUser: AuthUser) => {
    if (authUser.role !== "ADMIN" && authUser.id !== id) {
      throw new AppError("Forbidden", 403, "FORBIDDEN");
    }

    const user = await db.user.findUnique({
      where: { id },
      select: userSelect,
    });

    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    return user;
  },
  getCurrentUser: async (authUser: AuthUser) => {
    const user = await db.user.findUnique({
      where: { id: authUser.id },
      select: currentUserSelect,
    });

    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    return user;
  },
  updateCurrentUser: async (input: { name: string; email: string }, authUser: AuthUser) => {
    try {
      const updatedUser = await db.user.update({
        where: { id: authUser.id },
        data: {
          name: input.name.trim(),
          email: input.email.trim().toLowerCase(),
        },
        select: currentUserSelect,
      });

      await activityService.createLog({
        action: "USER_PROFILE_UPDATED",
        entityType: "USER",
        entityId: updatedUser.id,
        message: `Updated profile for ${updatedUser.name}`,
        userId: authUser.id,
      });

      return updatedUser;
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
        throw new AppError("An account with this email already exists", 409, "EMAIL_TAKEN");
      }

      throw error;
    }
  },
  updateCurrentUserPassword: async (
    input: { currentPassword: string; newPassword: string },
    authUser: AuthUser,
  ) => {
    const user = await db.user.findUnique({
      where: { id: authUser.id },
      select: {
        id: true,
        name: true,
        passwordHash: true,
      },
    });

    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    const isCurrentPasswordValid = await bcrypt.compare(input.currentPassword, user.passwordHash);

    if (!isCurrentPasswordValid) {
      throw new AppError("Current password is incorrect", 400, "INVALID_CURRENT_PASSWORD");
    }

    const isSamePassword = await bcrypt.compare(input.newPassword, user.passwordHash);

    if (isSamePassword) {
      throw new AppError("New password must be different from the current password", 400, "PASSWORD_UNCHANGED");
    }

    const passwordHash = await bcrypt.hash(input.newPassword, 12);

    await db.user.update({
      where: { id: authUser.id },
      data: { passwordHash },
      select: currentUserSelect,
    });

    await activityService.createLog({
      action: "USER_PASSWORD_CHANGED",
      entityType: "USER",
      entityId: user.id,
      message: `Changed password for ${user.name}`,
      userId: authUser.id,
    });
  },
  updateRole: async (id: string, role: "ADMIN" | "STAFF", authUser: AuthUser) => {
    if (authUser.id === id && authUser.role === "ADMIN" && role !== "ADMIN") {
      throw new AppError("You cannot remove your own admin role", 400, "SELF_DEMOTION_BLOCKED");
    }

    const existingUser = await db.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        role: true,
      },
    });

    if (!existingUser) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    const updatedUser = await db.user.update({
      where: { id },
      data: { role },
      select: userSelect,
    });

    if (existingUser.role !== role) {
      await activityService.createLog({
        action: "USER_ROLE_CHANGED",
        entityType: "USER",
        entityId: updatedUser.id,
        message: `Changed ${updatedUser.name}'s role from ${existingUser.role} to ${role}`,
        userId: authUser.id,
      });
    }

    return updatedUser;
  },
  updateStatus: async (id: string, isActive: boolean, authUser: AuthUser) => {
    if (authUser.id === id && isActive === false) {
      throw new AppError("You cannot deactivate your own account", 400, "SELF_DEACTIVATION_BLOCKED");
    }

    const existingUser = await db.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        isActive: true,
      },
    });

    if (!existingUser) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    const updatedUser = await db.user.update({
      where: { id },
      data: { isActive },
      select: userSelect,
    });

    if (existingUser.isActive !== isActive) {
      await activityService.createLog({
        action: isActive ? "USER_ACTIVATED" : "USER_DEACTIVATED",
        entityType: "USER",
        entityId: updatedUser.id,
        message: `${isActive ? "Activated" : "Deactivated"} user ${updatedUser.name}`,
        userId: authUser.id,
      });
    }

    return updatedUser;
  },
};
