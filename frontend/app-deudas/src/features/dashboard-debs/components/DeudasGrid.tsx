import { DataGrid } from "@mui/x-data-grid";
import { Box, IconButton, Tooltip, Button } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import type { DeudasGridProps } from "../interfaces";

export const DeudasGrid = ({
  deudas,
  isLoading,
  onEdit,
  onDelete,
  onAdd,
  onPrint,
  onExportExcel,
}: DeudasGridProps) => {
  // Log simple para ver qué datos estamos recibiendo
  console.log("DeudasGrid - datos recibidos:", deudas?.[0]);
  if (deudas && deudas.length > 0) {
    console.log("DeudasGrid - monto del primer registro:", deudas[0].monto);
    console.log("DeudasGrid - tipo del monto:", typeof deudas[0].monto);
  }

  // Funciones para manejar las acciones de editar y eliminar
  const handleEdit = (id: number) => {
    console.log("Editar deuda con ID:", id);
    if (onEdit) {
      onEdit(id);
    }
  };

  const handleDelete = (id: number) => {
    console.log("Eliminar deuda con ID:", id);
    if (onDelete) {
      onDelete(id);
    }
  };

  // Definición de las columnas
  const columns = [
    {
      field: "concepto",
      headerName: "Concepto",
      flex: 1,
      minWidth: 200,
    },
    {
      field: "monto",
      headerName: "Monto",
      width: 120,
      renderCell: (params: any) => {
        console.log("RenderCell monto params:", params);
        const value = params.row.monto;

        // Mostrar el valor tal cual para diagnóstico
        console.log("Monto para renderizar:", value, "tipo:", typeof value);

        // Verificación extra rigurosa para evitar error de formateo
        if (value === null || value === undefined) {
          return "$0.00";
        }

        try {
          // Asegurar que estamos trabajando con un número
          const montoNumerico =
            typeof value === "string" ? parseFloat(value) : Number(value);
          if (isNaN(montoNumerico)) {
            return "$0.00";
          }
          return `$${montoNumerico.toFixed(2)}`;
        } catch (error) {
          console.error("Error formateando monto:", error);
          return `$0.00`; // Valor por defecto en caso de error
        }
      },
    },
    {
      field: "fechaCreacion",
      headerName: "Fecha Creación",
      width: 180,
      renderCell: (params: any) => {
        const value = params.value;
        if (!value) return "Sin fecha";
        try {
          // Intentar formatear la fecha
          const fecha = new Date(value);
          if (isNaN(fecha.getTime())) {
            return "Fecha inválida";
          }
          const dia = fecha.getDate().toString().padStart(2, "0");
          const mes = (fecha.getMonth() + 1).toString().padStart(2, "0");
          const año = fecha.getFullYear();
          return `${dia}/${mes}/${año}`;
        } catch (error) {
          console.error("Error formatting fechaCreacion:", error);
          return "Fecha inválida";
        }
      },
    },
    {
      field: "fechaVencimiento",
      headerName: "Fecha Vencimiento",
      width: 180,
      renderCell: (params: any) => {
        const value = params.value;
        if (!value) return "Sin fecha";
        try {
          // Intentar formatear la fecha
          const fecha = new Date(value);
          if (isNaN(fecha.getTime())) {
            return "Fecha inválida";
          }
          const dia = fecha.getDate().toString().padStart(2, "0");
          const mes = (fecha.getMonth() + 1).toString().padStart(2, "0");
          const año = fecha.getFullYear();
          return `${dia}/${mes}/${año}`;
        } catch (error) {
          console.error("Error formatting fechaVencimiento:", error);
          return "Fecha inválida";
        }
      },
    },
    {
      field: "estado",
      headerName: "Estado",
      width: 130,
      renderCell: (params: any) => {
        const value = params.row?.estado;
        if (typeof value !== "string" || !value) {
          return "No definido";
        }
        return value.charAt(0).toUpperCase() + value.slice(1);
      },
    },
    {
      field: "esDeudaPropia",
      headerName: "Tipo",
      width: 130,
      valueFormatter: (params: any) => {
        const value = params.value;
        try {
          return value === true ? "Propia" : "Ajena";
        } catch (error) {
          console.error("Error formatting esDeudaPropia:", error);
          return "Desconocido";
        }
      },
    },
    {
      field: "nombreContraparte",
      headerName: "Contraparte",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "notas",
      headerName: "Notas",
      flex: 1,
      minWidth: 200,
    },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 120,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: any) => {
        const id = params.row?.id;
        if (!id) return null;

        return (
          <Box sx={{ display: "flex", gap: 1 }}>
            <Tooltip title="Editar">
              <IconButton
                size="small"
                color="primary"
                onClick={() => handleEdit(id)}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Eliminar">
              <IconButton
                size="small"
                color="error"
                onClick={() => handleDelete(id)}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        );
      },
    },
  ] as const; // Aseguramos que TypeScript trate esto como un array readonly

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {/* Botón para agregar nueva deuda */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          mb: 2,
          gap: 2,
        }}
      >
        {onExportExcel && (
          <Button
            variant="outlined"
            color="success"
            startIcon={<FileDownloadIcon />}
            onClick={onExportExcel}
            size="medium"
          >
            Exportar Excel
          </Button>
        )}

        {onPrint && (
          <Button
            variant="outlined"
            color="primary"
            startIcon={<PrintIcon />}
            onClick={onPrint}
            size="medium"
            className="no-print"
          >
            Imprimir
          </Button>
        )}

        {onAdd && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={onAdd}
          >
            Agregar Deuda
          </Button>
        )}
      </Box>{" "}
      <DataGrid
        rows={deudas || []}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 10 },
          },
          sorting: {
            sortModel: [{ field: "fechaCreacion", sort: "desc" as const }],
          },
        }}
        loading={isLoading}
        pageSizeOptions={[10, 25, 50]}
        disableRowSelectionOnClick
        getRowHeight={() => "auto"}
        sx={{
          border: "none",
          backgroundColor: "background.paper",
          "& .MuiDataGrid-cell:focus": {
            outline: "none",
          },
          "& .MuiDataGrid-cell": {
            padding: { xs: "8px 4px", sm: "16px 8px" }, // Ajuste responsivo del padding
          },
          flexGrow: 1,
          height: "100% !important",
          width: "100%",
          overflow: "auto",
          "& .MuiDataGrid-virtualScroller::-webkit-scrollbar": {
            width: "8px",
            height: "8px",
          },
          "& .MuiDataGrid-virtualScroller::-webkit-scrollbar-track": {
            backgroundColor: "#f5f5f5",
          },
          "& .MuiDataGrid-virtualScroller::-webkit-scrollbar-thumb": {
            backgroundColor: "#e0e0e0",
            borderRadius: "4px",
            "&:hover": {
              backgroundColor: "#bdbdbd",
            },
          },
        }}
      />
    </Box>
  );
};
