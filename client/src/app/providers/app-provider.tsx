import { Outlet } from "react-router-dom";
import { AuthProvider } from "@/features/auth/components/auth-provider";

export function AppProvider() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}
