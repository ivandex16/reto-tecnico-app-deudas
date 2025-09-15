// Import XLSX library
import { utils, write } from "xlsx";
import type { Deuda } from "../../features/dashboard-debs/interfaces";

/**
 * Exporta un array de deudas a un archivo Excel (.xlsx)
 * @param deudas Array de objetos Deuda a exportar
 * @param fileName Nombre del archivo (sin extensión)
 */
export const exportDeudasToExcel = (
  deudas: Deuda[],
  fileName: string = "deudas"
) => {
  try {
    // Transformar los datos para mejorar el formato para Excel
    const data = deudas.map((deuda) => ({
      Concepto: deuda.concepto,
      Monto: deuda.monto,
      "Fecha Creación": formatDate(deuda.fechaCreacion),
      "Fecha Vencimiento": formatDate(deuda.fechaVencimiento),
      Estado: capitalizeFirstLetter(deuda.estado),
      Tipo: deuda.esDeudaPropia ? "Deuda propia" : "Me deben",
      Contraparte: deuda.nombreContraparte,
      Notas: deuda.notas,
    })); // Calcular totales

    const totalPropio = deudas
      .filter((deuda) => deuda.esDeudaPropia)
      .reduce((sum, deuda) => sum + deuda.monto, 0);

    const totalMeDeben = deudas
      .filter((deuda) => !deuda.esDeudaPropia)
      .reduce((sum, deuda) => sum + deuda.monto, 0);

    const totalGeneral = deudas.reduce((sum, deuda) => sum + deuda.monto, 0);

    // Crear un nuevo libro de trabajo
    const wb = utils.book_new();

    // Crear una hoja de trabajo desde los datos
    const ws = utils.json_to_sheet(data);

    // Añadir filas de totales
    // Obtener la última fila
    const range = utils.decode_range(ws["!ref"] || "A1");
    const lastRow = range.e.r + 1;

    // Añadir una fila en blanco
    utils.sheet_add_aoa(ws, [[""]], { origin: { r: lastRow, c: 0 } });

    // Añadir filas de totales
    utils.sheet_add_aoa(
      ws,
      [
        ["Total Deudas Propias:", totalPropio],
        ["Total Me Deben:", totalMeDeben],
        ["TOTAL GENERAL:", totalGeneral],
      ],
      { origin: { r: lastRow + 1, c: 0 } }
    );

    // Añadir la hoja al libro
    utils.book_append_sheet(wb, ws, "Deudas");

    // Generar el archivo y descargarlo usando Blob
    // Usar 'array' en lugar de 'binary' para mejor compatibilidad
    const wbout = write(wb, { bookType: "xlsx", type: "array" });

    // Crear el Blob y descargarlo
    const blob = new Blob([wbout], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName}.xlsx`;
    document.body.appendChild(a);
    a.click();

    // Limpiar
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 0);

    return true;
  } catch (error) {
    console.error("Error al exportar a Excel:", error);
    return false;
  }
};

/**
 * Formatea una fecha para mostrarla en formato dd/mm/yyyy
 */
const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Fecha inválida";

    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  } catch (error) {
    return "Fecha inválida";
  }
};

/**
 * Capitaliza la primera letra de una cadena
 */
const capitalizeFirstLetter = (string: string): string => {
  if (!string) return "";
  return string.charAt(0).toUpperCase() + string.slice(1);
};
