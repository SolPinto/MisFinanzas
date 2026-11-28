import { DefaultTheme } from '@react-navigation/native';

// Colores de la app: se cambian en un solo lugar
export const COLORS = {
  primary: '#1ABC9C', // verde agua del degradado
  tabIcon: '#5F9EA0',
  accent: '#007AFF', // botones y enlaces
  expenseType: '#964B00', // botón "Gasto/Ingreso" seleccionado
  income: '#2e7d32',
  expense: '#c62828',
  danger: '#FF3B30',
  text: '#111',
  muted: '#666',
  card: '#fff',
};

// Tema de React Navigation (lo usa AppLayout para el degradado)
export const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    text: 'rgba(80, 3, 136, 1)',
    primary: '#C0C0C0',
    background: COLORS.primary,
  },
};
