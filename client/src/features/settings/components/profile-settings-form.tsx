import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ApiError } from "@/lib/api";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useUpdateProfileMutation } from "@/features/settings/hooks/use-settings";
import { profileSettingsSchema, type ProfileSettingsValues } from "@/features/settings/schemas/settings.schema";
import type { AuthUser } from "@/types/auth";

export function ProfileSettingsForm({ user, onSuccess }: { user: AuthUser; onSuccess: (message: string) => void }) {
  const { setUser } = useAuth();
  const updateProfileMutation = useUpdateProfileMutation();
  const form = useForm<ProfileSettingsValues>({
    resolver: zodResolver(profileSettingsSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
    },
  });

  useEffect(() => {
    form.reset({
      name: user.name,
      email: user.email,
    });
  }, [form, user]);

  const apiError = updateProfileMutation.error instanceof ApiError ? updateProfileMutation.error.message : null;

  async function handleSubmit(values: ProfileSettingsValues) {
    const updatedUser = await updateProfileMutation.mutateAsync(values);
    setUser(updatedUser);
    onSuccess("Profile updated successfully.");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Update your display name and email address for the current account.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5 pt-1">
        {apiError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{apiError}</div> : null}
        <form className="space-y-5" onSubmit={form.handleSubmit(handleSubmit)}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="name">
              Name
            </label>
            <Input id="name" {...form.register("name")} />
            {form.formState.errors.name ? <p className="text-sm text-rose-600">{form.formState.errors.name.message}</p> : null}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="email">
              Email
            </label>
            <Input id="email" type="email" {...form.register("email")} />
            {form.formState.errors.email ? <p className="text-sm text-rose-600">{form.formState.errors.email.message}</p> : null}
          </div>
          <div className="flex justify-end pt-1">
            <Button type="submit" disabled={updateProfileMutation.isPending}>
              {updateProfileMutation.isPending ? "Saving..." : "Save Profile"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
