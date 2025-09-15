import { useMemo, useState } from "react";
import {
  Box,
  Chip,
  Stack,
  Typography,
  Tooltip,
  IconButton,
  Paper,
  useMediaQuery,
  Collapse,
  useTheme,
} from "@mui/material";
import FilterAltOffIcon from "@mui/icons-material/FilterAltOff";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import type { Deuda } from "../interfaces";

interface FilterBarProps {
  deudas: Deuda[];
  estadoFilter: string | null;
  tipoDeudaFilter: string | null;
  onEstadoFilterChange: (
    event: React.MouseEvent<HTMLElement>,
    newEstado: string | null
  ) => void;
  onTipoDeudaFilterChange: (
    event: React.MouseEvent<HTMLElement>,
    newTipoDeuda: string | null
  ) => void;
  onResetFilters: () => void;
}

export const FilterBar = ({
  deudas,
  estadoFilter,
  tipoDeudaFilter,
  onEstadoFilterChange,
  onTipoDeudaFilterChange,
  onResetFilters,
}: FilterBarProps) => {
  // Estado para controlar la expansión de los filtros en dispositivos móviles
  const [estadoExpanded, setEstadoExpanded] = useState(true);
  const [tipoExpanded, setTipoExpanded] = useState(true);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Calcular contadores para los filtros
  const filterCounts = useMemo(() => {
    return {
      pendiente: deudas.filter((d) => d.estado === "pendiente").length,
      pagada: deudas.filter((d) => d.estado === "pagada").length,
      vencida: deudas.filter((d) => d.estado === "vencida").length,
      propia: deudas.filter((d) => d.esDeudaPropia === true).length,
      ajena: deudas.filter((d) => d.esDeudaPropia === false).length,
      total: deudas.length,
    };
  }, [deudas]);

  // Handler para los chips de estado
  const handleEstadoChipClick =
    (estado: string | null) => (event: React.MouseEvent<HTMLElement>) => {
      onEstadoFilterChange(event, estado === estadoFilter ? null : estado);
    };

  // Handler para los chips de tipo
  const handleTipoChipClick =
    (tipo: string | null) => (event: React.MouseEvent<HTMLElement>) => {
      onTipoDeudaFilterChange(event, tipo === tipoDeudaFilter ? null : tipo);
    };

  return (
    <Paper
      elevation={0}
      sx={{
        mb: 1,
        p: isMobile ? 1 : 2,
        borderRadius: 2,
        backgroundColor: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(0, 0, 0, 0.1)"
            : "rgba(0, 0, 0, 0.02)",
        border: (theme) => `1px solid ${theme.palette.divider}`,
        "@media print": {
          display: "none",
        },
      }}
    >
      {isMobile ? (
        // Layout para dispositivos móviles
        <Box>
          {/* Sección de filtros de estado con toggle */}
          <Box sx={{ mb: 1 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
                pb: 0.5,
              }}
              onClick={() => setEstadoExpanded(!estadoExpanded)}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Estado de deuda
              </Typography>
              <IconButton size="small">
                {estadoExpanded ? (
                  <ExpandLessIcon fontSize="small" />
                ) : (
                  <ExpandMoreIcon fontSize="small" />
                )}
              </IconButton>
            </Box>

            <Collapse in={estadoExpanded}>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                <Chip
                  size="small"
                  label={`Pendientes (${filterCounts.pendiente})`}
                  color="error"
                  variant={estadoFilter === "pendiente" ? "filled" : "outlined"}
                  onClick={handleEstadoChipClick("pendiente")}
                />
                <Chip
                  size="small"
                  label={`Pagadas (${filterCounts.pagada})`}
                  color="success"
                  variant={estadoFilter === "pagada" ? "filled" : "outlined"}
                  onClick={handleEstadoChipClick("pagada")}
                />
                <Chip
                  size="small"
                  label={`Vencidas (${filterCounts.vencida})`}
                  color="warning"
                  variant={estadoFilter === "vencida" ? "filled" : "outlined"}
                  onClick={handleEstadoChipClick("vencida")}
                />
                <Chip
                  size="small"
                  label={`Todas (${filterCounts.total})`}
                  color="primary"
                  variant={estadoFilter === "" ? "filled" : "outlined"}
                  onClick={handleEstadoChipClick("")}
                />
              </Box>
            </Collapse>
          </Box>

          {/* Sección de filtros de tipo con toggle */}
          <Box sx={{ mb: 1 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
                pb: 0.5,
              }}
              onClick={() => setTipoExpanded(!tipoExpanded)}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Tipo de deuda
              </Typography>
              <IconButton size="small">
                {tipoExpanded ? (
                  <ExpandLessIcon fontSize="small" />
                ) : (
                  <ExpandMoreIcon fontSize="small" />
                )}
              </IconButton>
            </Box>

            <Collapse in={tipoExpanded}>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                <Chip
                  size="small"
                  label={`Deudas propias (${filterCounts.propia})`}
                  color="info"
                  variant={tipoDeudaFilter === "propia" ? "filled" : "outlined"}
                  onClick={handleTipoChipClick("propia")}
                />
                <Chip
                  size="small"
                  label={`Me deben (${filterCounts.ajena})`}
                  color="info"
                  variant={tipoDeudaFilter === "ajena" ? "filled" : "outlined"}
                  onClick={handleTipoChipClick("ajena")}
                />
                <Chip
                  size="small"
                  label={`Todas (${filterCounts.total})`}
                  color="secondary"
                  variant={tipoDeudaFilter === "" ? "filled" : "outlined"}
                  onClick={handleTipoChipClick("")}
                />
              </Box>
            </Collapse>
          </Box>

          {/* Botón para limpiar filtros */}
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Tooltip title="Limpiar todos los filtros">
              <IconButton
                onClick={onResetFilters}
                color="primary"
                size="small"
                sx={{
                  borderRadius: 1,
                  bgcolor: "rgba(25, 118, 210, 0.08)",
                  "&:hover": {
                    bgcolor: "rgba(25, 118, 210, 0.15)",
                  },
                }}
              >
                <FilterAltOffIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      ) : (
        // Layout para pantallas más grandes
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Box sx={{ flexGrow: 1, flexBasis: "300px", minWidth: "300px" }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Estado de deuda
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Chip
                label={`Pendientes (${filterCounts.pendiente})`}
                color="error"
                variant={estadoFilter === "pendiente" ? "filled" : "outlined"}
                onClick={handleEstadoChipClick("pendiente")}
                sx={{ m: 0.5 }}
              />
              <Chip
                label={`Pagadas (${filterCounts.pagada})`}
                color="success"
                variant={estadoFilter === "pagada" ? "filled" : "outlined"}
                onClick={handleEstadoChipClick("pagada")}
                sx={{ m: 0.5 }}
              />
              <Chip
                label={`Vencidas (${filterCounts.vencida})`}
                color="warning"
                variant={estadoFilter === "vencida" ? "filled" : "outlined"}
                onClick={handleEstadoChipClick("vencida")}
                sx={{ m: 0.5 }}
              />
              <Chip
                label={`Todas (${filterCounts.total})`}
                color="primary"
                variant={estadoFilter === "" ? "filled" : "outlined"}
                onClick={handleEstadoChipClick("")}
                sx={{ m: 0.5 }}
              />
            </Stack>
          </Box>

          <Box sx={{ flexGrow: 1, flexBasis: "300px", minWidth: "300px" }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Tipo de deuda
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Chip
                label={`Deudas propias (${filterCounts.propia})`}
                color="info"
                variant={tipoDeudaFilter === "propia" ? "filled" : "outlined"}
                onClick={handleTipoChipClick("propia")}
                sx={{ m: 0.5 }}
              />
              <Chip
                label={`Me deben (${filterCounts.ajena})`}
                color="info"
                variant={tipoDeudaFilter === "ajena" ? "filled" : "outlined"}
                onClick={handleTipoChipClick("ajena")}
                sx={{ m: 0.5 }}
              />
              <Chip
                label={`Todas (${filterCounts.total})`}
                color="secondary"
                variant={tipoDeudaFilter === "" ? "filled" : "outlined"}
                onClick={handleTipoChipClick("")}
                sx={{ m: 0.5 }}
              />
            </Stack>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              flexBasis: "100px",
            }}
          >
            <Tooltip title="Limpiar todos los filtros">
              <IconButton
                onClick={onResetFilters}
                color="primary"
                size="small"
                sx={{
                  borderRadius: 1,
                  bgcolor: "rgba(25, 118, 210, 0.08)",
                  "&:hover": {
                    bgcolor: "rgba(25, 118, 210, 0.15)",
                  },
                }}
              >
                <FilterAltOffIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      )}
    </Paper>
  );
};
