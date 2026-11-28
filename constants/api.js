// API pública de cotizaciones (sin API key). Pide atribución a ExchangeRate-API.
export const EXCHANGE_API_URL = 'https://open.er-api.com/v6/latest/USD';
export const EXCHANGE_API_CREDIT_URL = 'https://www.exchangerate-api.com';

// Moneda local de la app
export const LOCAL_CURRENCY = 'PYG';

// Monedas que se muestran en la pantalla de Cotizaciones
export const CURRENCIES = [
  { code: 'USD', name: 'Dólar estadounidense', flag: '🇺🇸' },
  { code: 'BRL', name: 'Real brasileño', flag: '🇧🇷' },
  { code: 'ARS', name: 'Peso argentino', flag: '🇦🇷' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'CLP', name: 'Peso chileno', flag: '🇨🇱' },
  { code: 'UYU', name: 'Peso uruguayo', flag: '🇺🇾' },
  { code: 'BOB', name: 'Boliviano', flag: '🇧🇴' },
  { code: 'GBP', name: 'Libra esterlina', flag: '🇬🇧' },
  { code: 'JPY', name: 'Yen japonés', flag: '🇯🇵' },
  { code: 'CNY', name: 'Yuan chino', flag: '🇨🇳' },
];
