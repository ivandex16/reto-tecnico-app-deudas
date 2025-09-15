/**
 * Formatea un número a formato de moneda
 * @param amount Monto a formatear
 * @returns Cadena formateada como moneda
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Formatea una fecha a formato legible
 * @param dateString Cadena de fecha en formato ISO
 * @returns Cadena de fecha formateada
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
