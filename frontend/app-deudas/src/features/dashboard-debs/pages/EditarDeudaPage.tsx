import { useEffect, useState } from "react";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Box,
  CircularProgress,
  Snackbar,
  Typography,
  Breadcrumbs,
  Link,
  Paper,
} from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import HomeIcon from "@mui/icons-material/Home";
import EditIcon from "@mui/icons-material/Edit";
import { useDebsStore } from "../store/useDebsStore";
import { DeudaForm } from "../components/DeudaForm";
import type { Deuda } from "../interfaces";
import { PATHS } from "../../../routes/paths";

export const EditarDeudaPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { deudas, fetchDeudas, updateDeuda } = useDebsStore();
  const [deuda, setDeuda] = useState<Partial<Deuda>>({});
  const [cargando, setCargando] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success"
  );

  useEffect(() => {
    // Cargar las deudas si no están ya cargadas
    if (deudas.length === 0) {
      fetchDeudas();
    } else {
      const deudaEncontrada = deudas.find((d) => d.id === Number(id));
      if (deudaEncontrada) {
        setDeuda(deudaEncontrada);
        setCargando(false);
      }
    }
  }, [id, deudas, fetchDeudas]);

  useEffect(() => {
    // Cuando las deudas se cargan, buscar la deuda con el ID especificado
    if (deudas.length > 0) {
      const deudaEncontrada = deudas.find((d) => d.id === Number(id));
      if (deudaEncontrada) {
        // Verificar si la deuda está pagada
        if (deudaEncontrada.estado === "pagada") {
          setSnackbarMessage("No se puede editar una deuda que ya está pagada");
          setSnackbarSeverity("error");
          setOpenSnackbar(true);

          // Redirigir después de un breve delay para mostrar el mensaje
          setTimeout(() => {
            navigate(PATHS.DASHBOARD);
          }, 3000);
          return;
        }

        setDeuda(deudaEncontrada);
        setCargando(false);
      }
    }
  }, [deudas, id, navigate]);

  const handleSubmit = async (formData: Partial<Deuda>) => {
    setIsSubmitting(true); // Activamos el loading solo durante el envío
    try {
      // Verificar si la deuda está pagada (doble verificación)
      const deudaActual = deudas.find((d) => d.id === Number(id));
      if (deudaActual && deudaActual.estado === "pagada") {
        setSnackbarMessage("No se puede editar una deuda que ya está pagada");
        setSnackbarSeverity("error");
        setOpenSnackbar(true);
        setIsSubmitting(false);
        return;
      }

      // Crear una copia limpia para el envío
      const deudaParaEnviar = { ...formData };

      // Eliminar campos que no deben enviarse en edición
      delete deudaParaEnviar.id;
      delete deudaParaEnviar.fechaCreacion;

      // Enviar al store
      await updateDeuda(Number(id), deudaParaEnviar);
      setSnackbarMessage("¡Deuda actualizada correctamente!");
      setSnackbarSeverity("success");
      setOpenSnackbar(true);

      // Redirigir después de un breve delay para mostrar el mensaje
      setTimeout(() => {
        navigate(PATHS.DASHBOARD);
      }, 1500);
    } catch (error) {
      setSnackbarMessage("Error al actualizar la deuda. Inténtalo de nuevo.");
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

  // Mostrar pantalla de carga mientras se obtienen los datos iniciales
  if (cargando) {
    return (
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
          backgroundColor: "white",
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, maxHeight: "100vh", overflow: "auto" }}>
      {/* Overlay de carga para el envío del formulario */}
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
              <EditIcon sx={{ mr: 0.5 }} fontSize="small" />
              Editar Deuda {deuda.concepto ? `- ${deuda.concepto}` : `#${id}`}
            </Typography>
          </Breadcrumbs>
        </Paper>

        <Typography variant="h4">Editar Deuda</Typography>
      </Box>

      <DeudaForm
        initialData={deuda}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isSubmitting}
        title="Editar Deuda"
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
