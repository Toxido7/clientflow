import { useEffect, useState } from "react";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { PageHeader } from "@/components/shared/page-header";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { PasswordSettingsForm } from "@/features/settings/components/password-settings-form";
import { ProfileSettingsForm } from "@/features/settings/components/profile-settings-form";
import { useSettingsProfile } from "@/features/settings/hooks/use-settings";

export function SettingsPage() {
  const { setUser } = useAuth();
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const profileQuery = useSettingsProfile();

  useEffect(() => {
    if (profileQuery.data) {
      setUser(profileQuery.data);
    }
  }, [profileQuery.data, setUser]);

  if (profileQuery.isLoading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (profileQuery.isError || !profileQuery.data) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
        We could not load your account settings right now. Please try again.
      </div>
    );
  }

  const currentUser = profileQuery.data;

  return (
    <div className="space-y-8">
      <PageHeader title="Settings" description="Manage your account profile and password in a clean, trustworthy workspace." />
      {feedbackMessage ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{feedbackMessage}</div> : null}
      <div className="grid gap-6 xl:grid-cols-2 xl:gap-7">
        <ProfileSettingsForm user={currentUser} onSuccess={setFeedbackMessage} />
        <PasswordSettingsForm onSuccess={setFeedbackMessage} />
      </div>
    </div>
  );
}
