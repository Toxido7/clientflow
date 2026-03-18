import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ApiError } from "@/lib/api";
import { useUpdatePasswordMutation } from "@/features/settings/hooks/use-settings";
import { passwordSettingsSchema, type PasswordSettingsValues } from "@/features/settings/schemas/settings.schema";

export function PasswordSettingsForm({ onSuccess }: { onSuccess: (message: string) => void }) {
  const updatePasswordMutation = useUpdatePasswordMutation();
  const form = useForm<PasswordSettingsValues>({
    resolver: zodResolver(passwordSettingsSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const apiError = updatePasswordMutation.error instanceof ApiError ? updatePasswordMutation.error.message : null;

  async function handleSubmit(values: PasswordSettingsValues) {
    const response = await updatePasswordMutation.mutateAsync({
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
    });
    form.reset();
    onSuccess(response.message ?? "Password updated successfully.");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Password</CardTitle>
        <CardDescription>Change your password without interrupting the current session.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5 pt-1">
        {apiError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{apiError}</div> : null}
        <form className="space-y-5" onSubmit={form.handleSubmit(handleSubmit)}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="currentPassword">
              Current Password
            </label>
            <Input id="currentPassword" type="password" autoComplete="current-password" {...form.register("currentPassword")} />
            {form.formState.errors.currentPassword ? (
              <p className="text-sm text-rose-600">{form.formState.errors.currentPassword.message}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="newPassword">
              New Password
            </label>
            <Input id="newPassword" type="password" autoComplete="new-password" {...form.register("newPassword")} />
            {form.formState.errors.newPassword ? <p className="text-sm text-rose-600">{form.formState.errors.newPassword.message}</p> : null}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="confirmPassword">
              Confirm New Password
            </label>
            <Input id="confirmPassword" type="password" autoComplete="new-password" {...form.register("confirmPassword")} />
            {form.formState.errors.confirmPassword ? (
              <p className="text-sm text-rose-600">{form.formState.errors.confirmPassword.message}</p>
            ) : null}
          </div>
          <div className="flex justify-end pt-1">
            <Button type="submit" disabled={updatePasswordMutation.isPending}>
              {updatePasswordMutation.isPending ? "Saving..." : "Update Password"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
