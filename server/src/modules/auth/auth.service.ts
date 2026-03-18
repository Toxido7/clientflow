import bcrypt from "bcryptjs";
import { db } from "../../config/db.js";
import { AppError } from "../../utils/app-error.js";
import { signToken } from "../../utils/jwt.js";
import { toSafeUser } from "./auth.utils.js";
import type { AuthResponse, SafeUser } from "./auth.types.js";

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

function buildAuthPayload(user: SafeUser): AuthResponse {
  const token = signToken({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    isActive: user.isActive,
  });

  return {
    user,
    token,
  };
}

export const authService = {
  register: async ({ name, email, password }: RegisterInput): Promise<AuthResponse> => {
    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(password, 12);

    try {
      const user = await db.user.create({
        data: {
          name: name.trim(),
          email: normalizedEmail,
          passwordHash,
        },
      });

      return buildAuthPayload(toSafeUser(user));
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
        throw new AppError("An account with this email already exists", 409, "EMAIL_TAKEN");
      }

      throw error;
    }
  },
  login: async ({ email, password }: LoginInput): Promise<AuthResponse> => {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await db.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (!user) {
      throw new AppError("Invalid email or password", 401, "INVALID_CREDENTIALS");
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new AppError("Invalid email or password", 401, "INVALID_CREDENTIALS");
    }

    if (!user.isActive) {
      throw new AppError("This account is inactive", 403, "ACCOUNT_INACTIVE");
    }

    return buildAuthPayload(toSafeUser(user));
  },
  me: async (userId: string): Promise<SafeUser> => {
    const user = await db.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    if (!user.isActive) {
      throw new AppError("This account is inactive", 403, "ACCOUNT_INACTIVE");
    }

    return toSafeUser(user);
  },
};
