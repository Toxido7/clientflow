import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ApiError } from "@/lib/api";
import { authApi } from "@/features/auth/api/auth.api";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { AuthErrorAlert } from "@/features/auth/components/auth-error-alert";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { loginSchema, type LoginSchema } from "@/features/auth/schemas/auth.schema";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (payload) => {
      login(payload);
      const redirectTo = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? "/dashboard";
      navigate(redirectTo, { replace: true });
    },
  });

  const apiError = loginMutation.error instanceof ApiError ? loginMutation.error.message : null;

  return (
    <AuthShell>
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-[-0.04em] text-slate-950">Welcome back</h1>
          <p className="text-sm leading-6 text-slate-500">Sign in to access your protected workspace and continue where you left off.</p>
        </div>
        <AuthErrorAlert message={apiError} />
        <form className="space-y-4" onSubmit={form.handleSubmit((values) => loginMutation.mutate(values))}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="email">
              Email
            </label>
            <Input id="email" type="email" placeholder="Email address" {...form.register("email")} />
            {form.formState.errors.email && <p className="text-sm text-rose-600">{form.formState.errors.email.message}</p>}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="password">
              Password
            </label>
            <Input id="password" type="password" placeholder="Password" {...form.register("password")} />
            {form.formState.errors.password && <p className="text-sm text-rose-600">{form.formState.errors.password.message}</p>}
          </div>
          <Button className="w-full" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "Signing in..." : "Sign In"}
          </Button>
        </form>
        <p className="text-center text-sm text-slate-500">
          Need an account?{" "}
          <Link className="font-medium text-slate-900" to="/register">
            Create one
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
