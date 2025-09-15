export interface Deuda {
  id: number;
  concepto: string;
  monto: number;
  fechaCreacion: string;
  fechaVencimiento: string;
  estado: string;
  esDeudaPropia: boolean;
  nombreContraparte: string;
  notas: string;
}
