import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { settingsApi } from "@/features/settings/api/settings.api";

const settingsQueryKeys = {
  currentUser: ["settings", "me"] as const,
};

export function useSettingsProfile() {
  return useQuery({
    queryKey: settingsQueryKeys.currentUser,
    queryFn: settingsApi.me,
  });
}

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: settingsApi.updateProfile,
    onSuccess: async (user) => {
      queryClient.setQueryData(settingsQueryKeys.currentUser, user);
      await queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
    },
  });
}

export function useUpdatePasswordMutation() {
  return useMutation({
    mutationFn: settingsApi.updatePassword,
  });
}
