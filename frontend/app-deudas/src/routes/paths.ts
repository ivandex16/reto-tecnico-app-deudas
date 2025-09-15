// Rutas públicas
export const PUBLIC_PATHS = {
  LOGIN: "/login",
  REGISTER: "/register",
  ROOT: "/",
} as const;

// Rutas privadas
export const PRIVATE_PATHS = {
  DASHBOARD: "/dashboard",
  DASHBOARD_DEUDAS: "/dashboard/deudas",
  DASHBOARD_EDITAR_DEUDA: "/dashboard/deudas/editar/:id",
  DASHBOARD_CREAR_DEUDA: "/dashboard/deudas/crear",
  DASHBOARD_CONFIG: "/dashboard/configuracion",
  DASHBOARD_PRINT: "/dashboard/print",
  PROFILE: "/profile",
} as const;

export const PATHS = {
  ...PUBLIC_PATHS,
  ...PRIVATE_PATHS,
} as const;
