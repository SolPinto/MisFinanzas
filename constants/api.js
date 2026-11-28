// API pública de cotizaciones referenciales (sin API key). Pide atribución a ExchangeRate-API.
export const EXCHANGE_API_URL = 'https://open.er-api.com/v6/latest/USD';
export const EXCHANGE_API_CREDIT_URL = 'https://www.exchangerate-api.com';

// Moneda local de la app
export const LOCAL_CURRENCY = 'PYG';

// Monedas con cotización referencial (el dólar tiene su propia tabla con compra y venta)
export const CURRENCIES = [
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

// DolarPy: compra y venta del dólar en casas de cambio y bancos de Paraguay (proyecto abierto)
export const DOLARPY_URL = 'https://dolar.melizeche.com/api/1.0/';
export const DOLARPY_CREDIT_URL = 'https://github.com/melizeche/dolarPy';

// Nombre que se muestra para cada fuente de DolarPy (en este orden)
export const DOLLAR_SOURCES = {
  continental: 'Banco Continental',
  cambioschaco: 'Cambios Chaco',
  maxicambios: 'Maxicambios',
  mundialcambios: 'Mundial Cambios',
  cambiosalberdi: 'Cambios Alberdi',
  eurocambios: 'Eurocambios',
  mydcambios: 'MyD Cambios',
  bonanza: 'Bonanza Cambios',
  lamoneda: 'La Moneda',
  familiar: 'Banco Familiar',
  gnbfusion: 'Banco GNB',
  bcp: 'BCP (referencial)',
  set: 'SET (referencial)',
};
