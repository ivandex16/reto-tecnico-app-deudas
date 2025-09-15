import React, { useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Chip,
  Stack,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
  Card,
  CardContent,
  CardHeader,
  alpha,
} from "@mui/material";
import { usePrint } from "../../context/PrintModeContext";
import { useDebsStore } from "../dashboard-debs/store/useDebsStore";
import PendingIcon from "@mui/icons-material/Pending";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import { formatCurrency } from "../../utils/formatters/index";
import { PrintableReport } from "../../components/common/PrintableReport";

/**
 * Prints a summary of all debts in a beautiful report format
 */
export const DebtPrintableReport: React.FC = () => {
  const { deudas, fetchDeudas } = useDebsStore();
  const { handlePrint } = usePrint();
  const theme = useTheme();

  useEffect(() => {
    fetchDeudas();
  }, [fetchDeudas]);

  // Calculate summary statistics
  const summaryStats = {
    totalAmount: deudas.reduce((sum, deuda) => sum + Number(deuda.monto), 0),
    pendingAmount: deudas
      .filter((d) => d.estado === "pendiente")
      .reduce((sum, deuda) => sum + Number(deuda.monto), 0),
    paidAmount: deudas
      .filter((d) => d.estado === "pagada")
      .reduce((sum, deuda) => sum + Number(deuda.monto), 0),
    overdueAmount: deudas
      .filter((d) => d.estado === "vencida")
      .reduce((sum, deuda) => sum + Number(deuda.monto), 0),
    ownedAmount: deudas
      .filter((d) => d.esDeudaPropia === true)
      .reduce((sum, deuda) => sum + Number(deuda.monto), 0),
    owedAmount: deudas
      .filter((d) => d.esDeudaPropia === false)
      .reduce((sum, deuda) => sum + Number(deuda.monto), 0),
    pendingCount: deudas.filter((d) => d.estado === "pendiente").length,
    paidCount: deudas.filter((d) => d.estado === "pagada").length,
    overdueCount: deudas.filter((d) => d.estado === "vencida").length,
    ownedCount: deudas.filter((d) => d.esDeudaPropia === true).length,
    owedCount: deudas.filter((d) => d.esDeudaPropia === false).length,
    totalCount: deudas.length,
  };

  // Format dates for better presentation
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // Get upcoming payments (pending debts ordered by fecha_vencimiento)
  const upcomingPayments = [...deudas]
    .filter((deuda) => deuda.estado === "pendiente")
    .sort(
      (a, b) =>
        new Date(a.fechaVencimiento).getTime() -
        new Date(b.fechaVencimiento).getTime()
    )
    .slice(0, 5);

  return (
    <PrintableReport
      title="Informe de Deudas"
      description="Resumen completo de todas las deudas registradas en el sistema"
      onPrint={handlePrint}
    >
      {/* Summary Section */}
      <Box
        sx={{
          mb: 5,
          width: "100%",
          maxWidth: "100%",
          overflow: "hidden",
        }}
      >
        <Typography
          variant="h5"
          gutterBottom
          fontWeight="medium"
          color="primary"
        >
          Resumen General
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            flexWrap: "wrap",
            gap: 3,
            mb: 3,
          }}
        >
          <Box sx={{ flex: "1 1 300px" }}>
            <Card elevation={0} variant="outlined" sx={{ height: "100%" }}>
              <CardHeader
                title="Balance de Deudas"
                titleTypographyProps={{
                  variant: "subtitle1",
                  fontWeight: "bold",
                }}
              />
              <CardContent>
                <Stack spacing={2}>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography variant="body2" color="text.secondary">
                      Total deudas:
                    </Typography>
                    <Typography variant="h6" fontWeight="bold">
                      {formatCurrency(summaryStats.totalAmount)}
                    </Typography>
                  </Box>
                  <Divider />
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box display="flex" alignItems="center">
                      <AccountBalanceWalletIcon
                        sx={{
                          color: theme.palette.primary.main,
                          mr: 1,
                          fontSize: 20,
                        }}
                      />
                      <Typography variant="body2">Deudas propias:</Typography>
                    </Box>
                    <Typography
                      variant="body1"
                      fontWeight="medium"
                      color="primary"
                    >
                      {formatCurrency(summaryStats.ownedAmount)}
                    </Typography>
                  </Box>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box display="flex" alignItems="center">
                      <MonetizationOnIcon
                        sx={{
                          color: theme.palette.secondary.main,
                          mr: 1,
                          fontSize: 20,
                        }}
                      />
                      <Typography variant="body2">Me deben:</Typography>
                    </Box>
                    <Typography
                      variant="body1"
                      fontWeight="medium"
                      color="secondary"
                    >
                      {formatCurrency(summaryStats.owedAmount)}
                    </Typography>
                  </Box>
                  <Divider />
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography variant="body2" fontWeight="medium">
                      Balance Neto:
                    </Typography>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      color={
                        summaryStats.owedAmount > summaryStats.ownedAmount
                          ? "success.main"
                          : "error.main"
                      }
                    >
                      {formatCurrency(
                        summaryStats.owedAmount - summaryStats.ownedAmount
                      )}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Box>

          <Box sx={{ flex: "1 1 300px" }}>
            <Card elevation={0} variant="outlined" sx={{ height: "100%" }}>
              <CardHeader
                title="Estado de Deudas"
                titleTypographyProps={{
                  variant: "subtitle1",
                  fontWeight: "bold",
                }}
              />
              <CardContent>
                <Stack spacing={2}>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box display="flex" alignItems="center">
                      <PendingIcon
                        sx={{
                          color: theme.palette.info.main,
                          mr: 1,
                          fontSize: 20,
                        }}
                      />
                      <Typography variant="body2">Pendientes:</Typography>
                    </Box>
                    <Box display="flex" alignItems="center">
                      <Typography variant="body2" sx={{ mr: 1 }}>
                        {summaryStats.pendingCount} deudas
                      </Typography>
                      <Typography
                        variant="body1"
                        fontWeight="medium"
                        color="info.main"
                      >
                        {formatCurrency(summaryStats.pendingAmount)}
                      </Typography>
                    </Box>
                  </Box>

                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box display="flex" alignItems="center">
                      <CheckCircleIcon
                        sx={{
                          color: theme.palette.success.main,
                          mr: 1,
                          fontSize: 20,
                        }}
                      />
                      <Typography variant="body2">Pagadas:</Typography>
                    </Box>
                    <Box display="flex" alignItems="center">
                      <Typography variant="body2" sx={{ mr: 1 }}>
                        {summaryStats.paidCount} deudas
                      </Typography>
                      <Typography
                        variant="body1"
                        fontWeight="medium"
                        color="success.main"
                      >
                        {formatCurrency(summaryStats.paidAmount)}
                      </Typography>
                    </Box>
                  </Box>

                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box display="flex" alignItems="center">
                      <WarningIcon
                        sx={{
                          color: theme.palette.warning.main,
                          mr: 1,
                          fontSize: 20,
                        }}
                      />
                      <Typography variant="body2">Vencidas:</Typography>
                    </Box>
                    <Box display="flex" alignItems="center">
                      <Typography variant="body2" sx={{ mr: 1 }}>
                        {summaryStats.overdueCount} deudas
                      </Typography>
                      <Typography
                        variant="body1"
                        fontWeight="medium"
                        color="warning.main"
                      >
                        {formatCurrency(summaryStats.overdueAmount)}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>

      {/* Upcoming Payments Section */}
      <Box
        sx={{
          mb: 5,
          width: "100%",
          maxWidth: "100%",
          overflow: "hidden",
        }}
        className="avoid-break"
      >
        <Typography
          variant="h5"
          gutterBottom
          fontWeight="medium"
          color="primary"
        >
          Próximos Pagos
        </Typography>

        <TableContainer
          component={Paper}
          variant="outlined"
          elevation={0}
          sx={{
            overflow: "auto",
            maxWidth: "100%",
            "&::-webkit-scrollbar": {
              height: "8px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: alpha(theme.palette.primary.main, 0.2),
              borderRadius: "4px",
            },
          }}
        >
          <Table sx={{ minWidth: { xs: 450, sm: 650 } }} size="small">
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: alpha(theme.palette.primary.main, 0.05),
                }}
              >
                <TableCell>
                  <strong>Concepto</strong>
                </TableCell>
                <TableCell>
                  <strong>Tipo</strong>
                </TableCell>
                <TableCell>
                  <strong>Monto</strong>
                </TableCell>
                <TableCell>
                  <strong>Fecha Vencimiento</strong>
                </TableCell>
                <TableCell>
                  <strong>Estado</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {upcomingPayments.length > 0 ? (
                upcomingPayments.map((deuda) => (
                  <TableRow key={deuda.id}>
                    <TableCell>{deuda.concepto}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={
                          deuda.esDeudaPropia ? "Deuda propia" : "Me deben"
                        }
                        color={deuda.esDeudaPropia ? "primary" : "secondary"}
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography
                        fontWeight="medium"
                        color={deuda.esDeudaPropia ? "primary" : "secondary"}
                      >
                        {formatCurrency(Number(deuda.monto))}
                      </Typography>
                    </TableCell>
                    <TableCell>{formatDate(deuda.fechaVencimiento)}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label="Pendiente"
                        color="info"
                        icon={<PendingIcon />}
                      />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    <Typography variant="body2" color="text.secondary">
                      No hay pagos pendientes
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* All Debts Section was removed as requested */}
    </PrintableReport>
  );
};
