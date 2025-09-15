import React from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";

interface PrintableReportProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  onPrint?: () => void;
}

/**
 * A wrapper component to create beautiful printable reports
 * with consistent header/footer and print controls
 */
export const PrintableReport: React.FC<PrintableReportProps> = ({
  title,
  description,
  children,
  onPrint,
}) => {
  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  const currentDate = new Date().toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3 },
        mb: 3,
        borderRadius: 2,
        position: "relative",
        overflow: "auto",
        width: "100%",
        maxWidth: "100%",
      }}
    >
      {/* Watermark for printed version */}
      <Box
        className="print-only"
        sx={{
          display: "none",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) rotate(-45deg)",
          opacity: 0.05,
          fontSize: "120px",
          fontWeight: "bold",
          pointerEvents: "none",
          width: "100%",
          textAlign: "center",
        }}
      >
        GESTIÓN DE DEUDAS
      </Box>

      {/* Report Header */}
      <Box
        className="report-header"
        sx={{ mb: 4, borderBottom: "1px solid rgba(0,0,0,0.1)", pb: 2 }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1,
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            fontWeight="bold"
            color="primary"
          >
            {title}
          </Typography>

          <Button
            variant="outlined"
            color="primary"
            startIcon={<PrintIcon />}
            onClick={handlePrint}
            className="no-print"
            size="small"
          >
            Imprimir
          </Button>
        </Box>

        {description && (
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            {description}
          </Typography>
        )}

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
          <Typography variant="caption" color="text.secondary">
            Generado el: {currentDate}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            className="print-only"
            sx={{ display: "none" }}
          >
            página: <span className="pageNumber"></span> de{" "}
            <span className="totalPages"></span>
          </Typography>
        </Box>
      </Box>

      {/* Report Content */}
      <Box className="report-content">{children}</Box>

      {/* Report Footer - Only visible when printing */}
      <Box
        className="report-footer print-only"
        sx={{
          display: "none",
          mt: 4,
          pt: 2,
          borderTop: "1px solid rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Este documento es un reporte oficial generado por el sistema de
          Gestión de Deudas.
        </Typography>
      </Box>
    </Paper>
  );
};
