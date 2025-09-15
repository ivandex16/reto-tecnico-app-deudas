import { useState } from "react";
import { Box, Container } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar";
import { Toolbar } from "../components/Toolbar";

// Datos de ejemplo - Esto debería venir de una API o store
const deudasMock = [
  {
    id: 4,
    concepto: "Pago compartido de Netflix anual",
    monto: 120,
    fechaCreacion: "2025-09-14T10:10:19.006Z",
    fechaVencimiento: "2025-09-30T00:00:00Z",
    estado: "pendiente",
    esDeudaPropia: true,
    nombreContraparte: "Roberto Silva",
    notas: "Mi parte de la suscripción anual",
  },
  {
    id: 5,
    concepto: "Almuerzo compartido",
    monto: 45,
    fechaCreacion: "2025-09-13T15:30:00.000Z",
    fechaVencimiento: "2025-09-20T00:00:00Z",
    estado: "pendiente",
    esDeudaPropia: false,
    nombreContraparte: "Ana Martínez",
    notas: "Almuerzo del viernes",
  },
];

export const DashboardPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <Sidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          height: "100vh",
          overflow: "hidden",
          position: "relative",
          ml: { xs: 0, sm: sidebarOpen ? "240px" : "64px" },
          transition: (theme) =>
            theme.transitions.create(["margin"], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Toolbar sidebarOpen={sidebarOpen} />

        {/* Contenido principal */}
        <Container
          maxWidth={false}
          sx={{
            p: { xs: 2, sm: 3 },
            mt: 8,
            height: "calc(100vh - 64px)",
            overflow: "auto",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              bgcolor: "background.paper",
              borderRadius: 1,
              p: { xs: 2, sm: 3 },
              flexGrow: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            <Outlet context={{ deudas: deudasMock }} />
          </Box>
        </Container>
      </Box>
    </Box>
  );
};
