import { Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "../features/login/pages/LoginPage";
import { RegisterPage } from "../features/login/pages/RegisterPage";
import {
  DashboardPage,
  EditarDeudaPage,
  CrearDeudaPage,
} from "../features/dashboard-debs/pages";
import { DeudasGridContainer } from "../features/dashboard-debs/containers/DeudasGridContainer";
import { DebtPrintableReport } from "../features/printable-reports/DebtPrintableReport";
import { PublicRoutes } from "./PublicRoutes";
import { PrivateRoutes } from "./PrivateRoutes";
import { PATHS } from "./paths";

export const AppRoutes = () => {
  return (
    <RouterRoutes>
      {/* Rutas públicas */}
      <Route element={<PublicRoutes />}>
        <Route path={PATHS.LOGIN} element={<LoginPage />} />
        <Route path={PATHS.REGISTER} element={<RegisterPage />} />
      </Route>

      {/* Rutas privadas */}
      <Route element={<PrivateRoutes />}>
        <Route path={PATHS.DASHBOARD} element={<DashboardPage />}>
          <Route index element={<DeudasGridContainer />} />
          <Route
            path={PATHS.DASHBOARD_DEUDAS}
            element={<DeudasGridContainer />}
          />
          <Route path="deudas/editar/:id" element={<EditarDeudaPage />} />
          <Route path="deudas/crear" element={<CrearDeudaPage />} />
          <Route path="print" element={<DebtPrintableReport />} />
        </Route>
      </Route>

      {/* Redirección por defecto */}
      <Route
        path={PATHS.ROOT}
        element={<Navigate to={PATHS.LOGIN} replace />}
      />

      {/* Ruta 404 */}
      <Route path="*" element={<Navigate to={PATHS.LOGIN} replace />} />
    </RouterRoutes>
  );
};
