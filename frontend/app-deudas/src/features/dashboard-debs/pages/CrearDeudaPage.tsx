import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Box,
  CircularProgress,
  Typography,
  Snackbar,
  Breadcrumbs,
  Link,
  Paper,
} from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import HomeIcon from "@mui/icons-material/Home";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { useDebsStore } from "../store/useDebsStore";
import { DeudaForm } from "../components/DeudaForm";
import type { Deuda } from "../interfaces";
import { PATHS } from "../../../routes/paths";

export const CrearDeudaPage = () => {
  const navigate = useNavigate();
  const { createDeuda } = useDebsStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success"
  );

  const handleSubmit = async (formData: Partial<Deuda>) => {
    setIsSubmitting(true); // Activamos el loading solo durante el envío
    try {
      // Crear una copia limpia para el envío
      const deudaParaEnviar = { ...formData } as Omit<Deuda, "id">;

      // Enviar al store para crear nueva deuda
      await createDeuda(deudaParaEnviar);
      setSnackbarMessage("¡Deuda creada correctamente!");
      setSnackbarSeverity("success");
      setOpenSnackbar(true);

      // Redirigir después de un breve delay para mostrar el mensaje
      setTimeout(() => {
        navigate(PATHS.DASHBOARD);
      }, 1500);
    } catch (error) {
      setSnackbarMessage("Error al crear la deuda. Inténtalo de nuevo.");
      setSnackbarSeverity("error");
      setOpenSnackbar(true);
    } finally {
      setIsSubmitting(false); // Desactivamos el loading cuando termina
    }
  };

  const handleCancel = () => {
    navigate(PATHS.DASHBOARD);
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  // Loading overlay que se muestra solo durante el envío del formulario
  return (
    <Box sx={{ p: 3, maxHeight: "100vh", overflow: "auto" }}>
      {/* Overlay de carga centrado - solo se muestra durante el envío */}
      {isSubmitting && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100vw",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            zIndex: 9999,
          }}
        >
          <CircularProgress size={60} />
        </Box>
      )}

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          mb: 3,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 1.5,
            backgroundColor: "background.default",
            borderRadius: 1,
          }}
        >
          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            aria-label="breadcrumb"
          >
            <Link
              component={RouterLink}
              to={PATHS.DASHBOARD}
              underline="hover"
              sx={{
                display: "flex",
                alignItems: "center",
                color: "text.primary",
                fontWeight: "medium",
              }}
            >
              <HomeIcon sx={{ mr: 0.5 }} fontSize="small" />
              Inicio
            </Link>
            <Typography
              sx={{
                display: "flex",
                alignItems: "center",
                fontWeight: "bold",
                color: "primary.main",
              }}
            >
              <AddCircleIcon sx={{ mr: 0.5 }} fontSize="small" />
              Crear Deuda
            </Typography>
          </Breadcrumbs>
        </Paper>

        <Typography variant="h4">Crear Deuda</Typography>
      </Box>

      <DeudaForm
        initialData={{
          concepto: "",
          monto: 0,
          fechaVencimiento: "",
          estado: "pendiente",
          esDeudaPropia: true,
          nombreContraparte: "",
          notas: "",
        }}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isSubmitting}
        title="Crear Deuda"
      />

      {/* Notificación de éxito/error */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <MuiAlert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
};
