import { apiClient } from "@/lib/api";
import type { AuthUser } from "@/types/auth";

interface UpdateProfileInput {
  name: string;
  email: string;
}

interface UpdatePasswordInput {
  currentPassword: string;
  newPassword: string;
}

export const settingsApi = {
  me: () => apiClient.get<AuthUser>("/users/me"),
  updateProfile: (payload: UpdateProfileInput) => apiClient.patch<AuthUser>("/users/me", payload),
  updatePassword: (payload: UpdatePasswordInput) => apiClient.patch<{ message: string }>("/users/me/password", payload),
};
