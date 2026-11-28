import { CURRENCIES, EXCHANGE_API_URL, LOCAL_CURRENCY } from '../constants/api';
import { formatDate } from '../utils/format';

// Devuelve cuántos guaraníes vale 1 unidad de cada moneda de CURRENCIES.
// La API entrega las tasas con base USD, por eso se convierte:
//   1 unidad de X = (PYG por USD) / (X por USD) guaraníes
export async function getExchangeRates() {
  const response = await fetch(EXCHANGE_API_URL);
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);

  const json = await response.json();
  if (json.result !== 'success') throw new Error('La API no devolvió cotizaciones');

  const pygPerUsd = json.rates?.[LOCAL_CURRENCY];
  if (!pygPerUsd) throw new Error('La API no tiene la cotización del guaraní');

  const rates = CURRENCIES.filter((currency) => json.rates[currency.code]).map((currency) => ({
    ...currency,
    value: pygPerUsd / json.rates[currency.code],
  }));

  // time_last_update_unix viene en segundos; Date necesita milisegundos
  const updatedAt = json.time_last_update_unix
    ? formatDate(new Date(json.time_last_update_unix * 1000))
    : '';

  return { rates, updatedAt };
}
