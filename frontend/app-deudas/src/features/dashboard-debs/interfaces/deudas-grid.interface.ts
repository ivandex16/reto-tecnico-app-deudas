import type { Deuda } from "./deuda.interface";

export interface DeudasGridProps {
  deudas: Deuda[];
  isLoading?: boolean;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
  onAdd?: () => void; // Función para manejar la adición de una nueva deuda
  onPrint?: () => void; // Función para manejar la impresión
  onExportExcel?: () => void; // Función para exportar a Excel
}

export interface DeudasGridConfig {
  pageSize: number;
  sortField: keyof Deuda;
  sortDirection: "asc" | "desc";
}
