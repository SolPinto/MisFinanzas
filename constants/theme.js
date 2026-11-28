import { DefaultTheme } from '@react-navigation/native';

// Paleta de la app: para cambiar el estilo alcanza con editar estos valores
export const COLORS = {
  primary: '#1D4289', // azul: encabezados, barra de pestañas, títulos y botones
  highlight: '#CEDD00', // verde lima: botón +, pestaña activa y botón principal
  accentSoft: '#EAF2FD', // fondo de íconos
  cardSoft: '#F1F8FF', // tarjetas celestes (balance, ingresos, gastos)
  cardSoftBorder: '#DCEBFA',
  background: '#FAFAFA', // fondo de las pantallas
  card: '#FFFFFF',
  text: '#1F2937',
  muted: '#6B7280',
  border: '#DDE3EC',
  income: '#12A150',
  expense: '#E5484D',
  danger: '#E5484D',
  onHeader: '#FFFFFF', // texto sobre el encabezado azul
  onHeaderMuted: 'rgba(255,255,255,0.8)',
};

// Tema de React Navigation
export const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
    card: COLORS.card,
    text: COLORS.text,
    border: COLORS.border,
  },
};
