// Tipos de producto financiero.
// isAsset: true = suma al patrimonio (activo); false = resta (deuda)
export const PRODUCT_KINDS = {
  investment: {
    title: 'Inversiones',
    singular: 'inversión',
    newTitle: 'Nueva inversión',
    emptyText: 'Todavía no cargaste ninguna inversión.',
    icon: 'trending-up-outline',
    amountLabel: 'Monto invertido',
    monthlyLabel: null,
    isAsset: true,
    help: 'CDA, bonos, fondos de inversión, acciones…',
  },
  savings: {
    title: 'Ahorro programado',
    singular: 'ahorro programado',
    newTitle: 'Nuevo ahorro programado',
    emptyText: 'Todavía no cargaste ningún ahorro programado.',
    icon: 'calendar-outline',
    amountLabel: 'Saldo ahorrado',
    monthlyLabel: 'Aporte mensual',
    isAsset: true,
    help: 'Un monto fijo que ahorrás todos los meses.',
  },
  loan: {
    title: 'Préstamos',
    singular: 'préstamo',
    newTitle: 'Nuevo préstamo',
    emptyText: 'Todavía no cargaste ningún préstamo.',
    icon: 'card-outline',
    amountLabel: 'Saldo adeudado',
    monthlyLabel: 'Cuota mensual',
    isAsset: false,
    help: 'Lo que todavía debés de cada préstamo.',
  },
};

// Tipos de inversión (los bonos van acá: son una inversión, igual que un CDA)
export const INVESTMENT_TYPES = [
  { value: 'CDA', label: 'CDA' },
  { value: 'Bono', label: 'Bono' },
  { value: 'Fondo', label: 'Fondo' },
  { value: 'Acciones', label: 'Acciones' },
  { value: 'Otro', label: 'Otro' },
];
