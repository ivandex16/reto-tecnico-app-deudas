import { useEffect } from "react";
import { DeudasGrid } from "../components/DeudasGrid";
import { FilterBar } from "../components/FilterBar";
import { useDebsStore } from "../store/useDebsStore";
import { useGridActions } from "../hooks/useGridActions";
import { useFilters } from "../hooks/useFilters";
import { useNavigate } from "react-router-dom";
import { PATHS } from "../../../routes/paths";
import { exportDeudasToExcel } from "../../../utils/exporters/excelExporter";

export const DeudasGridContainer = () => {
  const { deudas, fetchDeudas, isLoading } = useDebsStore();
  const navigate = useNavigate();

  // Usar los hooks personalizados para desacoplar la lógica
  const { onEdit, onDelete, onAdd } = useGridActions();
  const {
    estadoFilter,
    tipoDeudaFilter,
    handleEstadoFilterChange,
    handleTipoDeudaFilterChange,
    handleResetFilters,
    filters,
  } = useFilters();

  useEffect(() => {
    // Cargar las deudas cuando el componente se monta o los filtros cambian
    fetchDeudas(filters);
  }, [fetchDeudas, filters]);

  const navigateToPrintReport = () => {
    navigate(PATHS.DASHBOARD_PRINT);
  };

  const handleExportToExcel = () => {
    // Exportar las deudas actuales (con los filtros aplicados)
    exportDeudasToExcel(
      deudas,
      `deudas_export_${new Date().toISOString().split("T")[0]}`
    );
  };

  return (
    <>
      <FilterBar
        deudas={deudas}
        estadoFilter={estadoFilter}
        tipoDeudaFilter={tipoDeudaFilter}
        onEstadoFilterChange={handleEstadoFilterChange}
        onTipoDeudaFilterChange={handleTipoDeudaFilterChange}
        onResetFilters={handleResetFilters}
      />

      <DeudasGrid
        deudas={deudas}
        isLoading={isLoading}
        onEdit={onEdit}
        onDelete={onDelete}
        onAdd={onAdd}
        onPrint={navigateToPrintReport}
        onExportExcel={handleExportToExcel}
      />
    </>
  );
};
