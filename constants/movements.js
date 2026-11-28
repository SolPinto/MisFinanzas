// Tipos de movimiento: el valor se guarda en AsyncStorage, la etiqueta se muestra
export const MOVEMENT_TYPES = [
  { value: 'Expense', label: 'Gasto' },
  { value: 'Income', label: 'Ingreso' },
];

// Categorías con su ícono de Ionicons
export const CATEGORIES = [
  { value: 'Comida', label: 'Comida', icon: 'fast-food-outline' },
  { value: 'Transporte', label: 'Transporte', icon: 'bus-outline' },
  { value: 'Servicios', label: 'Servicios', icon: 'flash-outline' },
  { value: 'Salud', label: 'Salud', icon: 'medkit-outline' },
  { value: 'Estudio', label: 'Estudio', icon: 'school-outline' },
  { value: 'Sueldo', label: 'Sueldo', icon: 'briefcase-outline' },
  { value: 'Otros', label: 'Otros', icon: 'ellipsis-horizontal' },
];

// Ícono de una categoría (o uno genérico si no existe)
export function getCategoryIcon(category) {
  return CATEGORIES.find((c) => c.value === category)?.icon || 'pricetag-outline';
}
