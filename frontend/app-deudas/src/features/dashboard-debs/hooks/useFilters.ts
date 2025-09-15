import { useState, useEffect } from "react";
import { useDebsStore } from "../store/useDebsStore";
import type { DeudasFilters } from "../interfaces";

interface UseFiltersReturn {
  estadoFilter: string | null;
  tipoDeudaFilter: string | null;
  handleEstadoFilterChange: (
    event: React.MouseEvent<HTMLElement>,
    newEstado: string | null
  ) => void;
  handleTipoDeudaFilterChange: (
    event: React.MouseEvent<HTMLElement>,
    newTipoDeuda: string | null
  ) => void;
  handleResetFilters: () => void;
  filters: DeudasFilters;
}

export const useFilters = (): UseFiltersReturn => {
  const { filters, setFilters } = useDebsStore();
  const [estadoFilter, setEstadoFilter] = useState<string | null>(null);
  const [tipoDeudaFilter, setTipoDeudaFilter] = useState<string | null>(null);

  // Sincroniza el estado local con los filtros del store cuando cambian externamente
  useEffect(() => {
    if (filters.estado) {
      setEstadoFilter(filters.estado);
    } else {
      setEstadoFilter(null);
    }

    if (filters.esDeudaPropia !== undefined) {
      setTipoDeudaFilter(filters.esDeudaPropia ? "propia" : "ajena");
    } else {
      setTipoDeudaFilter(null);
    }
  }, [filters]);

  // Handler para el filtro de estado
  const handleEstadoFilterChange = (
    _event: React.MouseEvent<HTMLElement>,
    newEstado: string | null
  ) => {
    setEstadoFilter(newEstado);

    // Actualizamos los filtros en el store
    setFilters({
      ...filters,
      estado: newEstado === "" || newEstado === null ? undefined : newEstado,
    });
  };

  // Handler para el filtro de tipo de deuda
  const handleTipoDeudaFilterChange = (
    _event: React.MouseEvent<HTMLElement>,
    newTipoDeuda: string | null
  ) => {
    setTipoDeudaFilter(newTipoDeuda);

    // Actualizamos los filtros en el store
    let esDeudaPropia: boolean | undefined = undefined;

    if (newTipoDeuda === "propia") {
      esDeudaPropia = true;
    } else if (newTipoDeuda === "ajena") {
      esDeudaPropia = false;
    }

    setFilters({
      ...filters,
      esDeudaPropia,
    });
  };

  // Handler para resetear filtros
  const handleResetFilters = () => {
    setEstadoFilter(null);
    setTipoDeudaFilter(null);
    // Asegúrate de establecer explícitamente todas las propiedades como undefined
    setFilters({
      estado: undefined,
      esDeudaPropia: undefined
    });
  };

  return {
    estadoFilter,
    tipoDeudaFilter,
    handleEstadoFilterChange,
    handleTipoDeudaFilterChange,
    handleResetFilters,
    filters,
  };
};
