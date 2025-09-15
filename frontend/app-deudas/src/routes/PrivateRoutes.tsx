import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../features/login/store/useAuthStore";
import { PUBLIC_PATHS } from "./paths";

export const PrivateRoutes = () => {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to={PUBLIC_PATHS.LOGIN} replace />;
  }

  return <Outlet />;
};
