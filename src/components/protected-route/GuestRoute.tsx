import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "@/app/modules/auth/store/useAuth.store";

export const GuestRoute = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/" />;
  }
  return <Outlet />;
};
