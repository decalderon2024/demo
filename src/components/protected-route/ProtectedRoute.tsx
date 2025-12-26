import { useAuthStore } from "@/app/modules/auth/store/useAuth.store";
import { Navigate, Outlet } from "react-router";

export const ProtectedRoute = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
};
