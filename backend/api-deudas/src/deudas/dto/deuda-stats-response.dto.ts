export class DeudaStatsResponseDto {
  totalDeudasPagadas: number;
  montoTotalDeudasPagadas: number;
  totalDeudasPendientes: number;
  saldoPendientePagar: number; // Lo que debo a otros
  saldoPendienteCobrar: number; // Lo que me deben
  cantidadDeudasPropias: number; // Cantidad de deudas que debo
  cantidadDeudasAFavor: number; // Cantidad de deudas que me deben
}
