import {
  Container,
  Typography,
  Button,
  Box,
  Card,
  CardContent,
  CardActions,
  Paper,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import PrintIcon from "@mui/icons-material/Print";
import DownloadIcon from "@mui/icons-material/Download";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { PATHS } from "../../routes/paths";

/**
 * Page that shows all available reports and print options
 */
export const PrintOptionsPage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        fontWeight="bold"
        color="primary"
      >
        Opciones de Impresión
      </Typography>

      <Typography
        variant="body1"
        paragraph
        color="text.secondary"
        sx={{ mb: 4 }}
      >
        Seleccione un formato de informe para visualizar e imprimir sus datos
        financieros.
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
        <Box sx={{ flex: "1 1 300px", display: "flex" }}>
          <Paper
            elevation={0}
            variant="outlined"
            sx={{
              p: 0,
              width: "100%",
              height: "100%",
              transition: "transform 0.2s, box-shadow 0.2s",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: 3,
              },
            }}
          >
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                border: "none",
                boxShadow: "none",
              }}
            >
              <Box
                sx={{
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  p: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <PrintIcon />
                <Typography variant="h6" fontWeight="medium">
                  Informe Completo
                </Typography>
              </Box>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Reporte detallado con todas las deudas registradas,
                  organizadas por estado y tipo.
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Incluye resumen financiero, gráficos de distribución y listado
                  completo de obligaciones.
                </Typography>
                <Typography variant="body2" fontWeight="medium" color="primary">
                  Ideal para: Control financiero completo, declaraciones,
                  archivo personal.
                </Typography>
              </CardContent>
              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                  component={RouterLink}
                  to={PATHS.DASHBOARD_PRINT}
                  variant="contained"
                  fullWidth
                  startIcon={<PrintIcon />}
                >
                  Ver e Imprimir
                </Button>
              </CardActions>
            </Card>
          </Paper>
        </Box>

        <Box sx={{ flex: "1 1 300px", display: "flex" }}>
          <Paper
            elevation={0}
            variant="outlined"
            sx={{
              p: 0,
              width: "100%",
              height: "100%",
              transition: "transform 0.2s, box-shadow 0.2s",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: 3,
              },
            }}
          >
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                border: "none",
                boxShadow: "none",
              }}
            >
              <Box
                sx={{
                  bgcolor: "secondary.main",
                  color: "secondary.contrastText",
                  p: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <DownloadIcon />
                <Typography variant="h6" fontWeight="medium">
                  Exportar Datos
                </Typography>
              </Box>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Exporta todos tus datos financieros a formatos estándar para
                  uso en otras aplicaciones.
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Formatos disponibles: Excel (.xlsx), CSV, JSON
                </Typography>
                <Typography
                  variant="body2"
                  fontWeight="medium"
                  color="secondary"
                >
                  Ideal para: Análisis externo, importación a software contable.
                </Typography>
              </CardContent>
              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                  component={RouterLink}
                  to={PATHS.DASHBOARD}
                  variant="contained"
                  color="secondary"
                  fullWidth
                  startIcon={<DownloadIcon />}
                >
                  Exportar Datos
                </Button>
              </CardActions>
            </Card>
          </Paper>
        </Box>

        <Box sx={{ flex: "1 1 300px", display: "flex" }}>
          <Paper
            elevation={0}
            variant="outlined"
            sx={{
              p: 0,
              width: "100%",
              height: "100%",
              transition: "transform 0.2s, box-shadow 0.2s",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: 3,
              },
            }}
          >
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                border: "none",
                boxShadow: "none",
              }}
            >
              <Box
                sx={{
                  bgcolor: "error.main",
                  color: "error.contrastText",
                  p: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <PictureAsPdfIcon />
                <Typography variant="h6" fontWeight="medium">
                  Informe PDF
                </Typography>
              </Box>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Genere un documento PDF profesional con todas sus obligaciones
                  financieras.
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Documento con marca de agua y encabezados personalizados.
                </Typography>
                <Typography variant="body2" fontWeight="medium" color="error">
                  Ideal para: Enviar por email, presentaciones formales,
                  documentación.
                </Typography>
              </CardContent>
              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                  component={RouterLink}
                  to={PATHS.DASHBOARD}
                  variant="contained"
                  color="error"
                  fullWidth
                  startIcon={<PictureAsPdfIcon />}
                >
                  Generar PDF
                </Button>
              </CardActions>
            </Card>
          </Paper>
        </Box>
      </Box>
    </Container>
  );
};
