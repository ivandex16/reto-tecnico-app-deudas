import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../features/login/store/useAuthStore";
import { PRIVATE_PATHS } from "./paths";

export const PublicRoutes = () => {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <Navigate to={PRIVATE_PATHS.DASHBOARD} replace />;
  }

  return <Outlet />;
};
