import { useQuery } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { useEffect, useMemo, useState } from "react";
import { authApi } from "@/features/auth/api/auth.api";
import { AuthContext } from "@/features/auth/context/auth-context";
import { clearStoredToken, getStoredToken, setStoredToken } from "@/features/auth/lib/auth-storage";
import type { AuthPayload, AuthUser } from "@/types/auth";

export function AuthProvider({ children }: PropsWithChildren) {
  const [token, setToken] = useState<string | null>(() => getStoredToken());
  const [user, setUser] = useState<AuthUser | null>(null);

  const meQuery = useQuery({
    queryKey: ["auth", "me", token],
    queryFn: authApi.me,
    enabled: Boolean(token),
    retry: false,
  });

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }

    if (meQuery.data) {
      setUser(meQuery.data);
    }
  }, [meQuery.data, token]);

  useEffect(() => {
    if (meQuery.isError) {
      clearStoredToken();
      setToken(null);
      setUser(null);
    }
  }, [meQuery.isError]);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isLoading: Boolean(token) && meQuery.isLoading && !user,
      login: (payload: AuthPayload) => {
        setStoredToken(payload.token);
        setToken(payload.token);
        setUser(payload.user);
      },
      logout: async () => {
        try {
          await authApi.logout();
        } finally {
          clearStoredToken();
          setToken(null);
          setUser(null);
        }
      },
      setUser,
    }),
    [meQuery.isLoading, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
