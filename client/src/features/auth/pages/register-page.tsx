import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ApiError } from "@/lib/api";
import { authApi } from "@/features/auth/api/auth.api";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { AuthErrorAlert } from "@/features/auth/components/auth-error-alert";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { registerSchema, type RegisterSchema } from "@/features/auth/schemas/auth.schema";

export function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const form = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: (payload) => {
      login(payload);
      navigate("/dashboard", { replace: true });
    },
  });

  const apiError = registerMutation.error instanceof ApiError ? registerMutation.error.message : null;

  return (
    <AuthShell>
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-[-0.04em] text-slate-950">Create your workspace</h1>
          <p className="text-sm leading-6 text-slate-500">Create your account to unlock the protected dashboard and team workspace.</p>
        </div>
        <AuthErrorAlert message={apiError} />
        <form className="space-y-4" onSubmit={form.handleSubmit((values) => registerMutation.mutate(values))}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="name">
              Full name
            </label>
            <Input id="name" placeholder="Full name" {...form.register("name")} />
            {form.formState.errors.name && <p className="text-sm text-rose-600">{form.formState.errors.name.message}</p>}
          </div>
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
          <Button className="w-full" disabled={registerMutation.isPending}>
            {registerMutation.isPending ? "Creating account..." : "Create Account"}
          </Button>
        </form>
        <p className="text-center text-sm text-slate-500">
          Already registered?{" "}
          <Link className="font-medium text-slate-900" to="/login">
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
