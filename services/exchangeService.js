import {
  CURRENCIES,
  DOLARPY_URL,
  DOLLAR_SOURCES,
  EXCHANGE_API_URL,
  LOCAL_CURRENCY,
} from '../constants/api';
import { formatDate } from '../utils/format';

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  return response.json();
}

// Cotización referencial de otras monedas: cuántos guaraníes vale 1 unidad.
// La API entrega las tasas con base USD, por eso se convierte:
//   1 unidad de X = (PYG por USD) / (X por USD) guaraníes
export async function getExchangeRates() {
  const json = await getJson(EXCHANGE_API_URL);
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

// Compra y venta del dólar en cada casa de cambio o banco (solo las que tienen datos)
export async function getDollarQuotes() {
  const json = await getJson(DOLARPY_URL);
  const sources = json.dolarpy || {};

  const quotes = Object.keys(DOLLAR_SOURCES)
    .filter((id) => Number(sources[id]?.compra) > 0 && Number(sources[id]?.venta) > 0)
    .map((id) => ({
      id,
      name: DOLLAR_SOURCES[id],
      compra: Number(sources[id].compra),
      venta: Number(sources[id].venta),
    }));

  if (quotes.length === 0) throw new Error('No hay cotizaciones del dólar disponibles');

  // "updated" viene como "2026-11-28 09:30:00"
  const [date = '', time = ''] = (json.updated || '').split(' ');
  const updatedAt = date ? `${date.split('-').reverse().join('/')} ${time.slice(0, 5)}` : '';

  return { quotes, updatedAt };
}
