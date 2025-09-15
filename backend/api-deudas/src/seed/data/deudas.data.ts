interface SeedDeuda {
  concepto: string;
  monto: number;
  esDeudaPropia: boolean;
  nombreContraparte: string;
  notas: string;
  userEmail: string; // Email del usuario al que pertenece la deuda
}

export const initialDeudas: SeedDeuda[] = [
  {
    concepto: 'Préstamo para laptop',
    monto: 1500,
    esDeudaPropia: true,
    nombreContraparte: 'Roberto Gómez',
    notas: 'Pagar en 3 cuotas mensuales',
    userEmail: 'juan@example.com',
  },
  {
    concepto: 'Alquiler compartido',
    monto: 800,
    esDeudaPropia: false,
    nombreContraparte: 'Carmen Ruiz',
    notas: 'Me debe su parte del alquiler de agosto',
    userEmail: 'maria@example.com',
  },
  {
    concepto: 'Compra de muebles',
    monto: 2500,
    esDeudaPropia: true,
    nombreContraparte: 'Muebles López S.A.',
    notas: 'Financiamiento de sala completa',
    userEmail: 'carlos@example.com',
  },
  {
    concepto: 'Préstamo personal',
    monto: 1000,
    esDeudaPropia: false,
    nombreContraparte: 'Miguel Torres',
    notas: 'Préstamo para matrícula universitaria',
    userEmail: 'ana@example.com',
  },
  {
    concepto: 'Reparación de coche',
    monto: 750,
    esDeudaPropia: true,
    nombreContraparte: 'Taller Mecánico Hernández',
    notas: 'Cambio de frenos y revisión general',
    userEmail: 'luis@example.com',
  },
  {
    concepto: 'Viaje compartido',
    monto: 600,
    esDeudaPropia: false,
    nombreContraparte: 'Laura Jiménez',
    notas: 'Su parte de los gastos del viaje a la playa',
    userEmail: 'sofia@example.com',
  },
  {
    concepto: 'Factura de servicios',
    monto: 350,
    esDeudaPropia: true,
    nombreContraparte: 'Compañía Eléctrica Municipal',
    notas: 'Factura pendiente del mes pasado',
    userEmail: 'pedro@example.com',
  },
];
