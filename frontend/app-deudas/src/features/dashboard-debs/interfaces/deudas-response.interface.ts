export interface DeudasResponse {
  deudas: Deuda[];
  totales: {
    cantidadDeudas: number;
    montoTotal: number;
  };
}

import type { Deuda } from "./deuda.interface";
