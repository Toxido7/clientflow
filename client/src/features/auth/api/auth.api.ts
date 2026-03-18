import { apiClient } from "@/lib/api";
import type { AuthPayload, AuthUser } from "@/types/auth";

interface LoginInput {
  email: string;
  password: string;
}

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export const authApi = {
  login: (payload: LoginInput) => apiClient.post<AuthPayload>("/auth/login", payload),
  register: (payload: RegisterInput) => apiClient.post<AuthPayload>("/auth/register", payload),
  logout: () => apiClient.post<{ message?: string }>("/auth/logout"),
  me: () => apiClient.get<AuthUser>("/auth/me"),
};
