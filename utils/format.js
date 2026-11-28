// Agrega puntos de miles: "1500000" → "1.500.000"
function withThousands(intString) {
  return intString.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Formatea un número como guaraníes: 150000 → "₲ 150.000"
export function formatGs(value) {
  const n = Math.round(Number(value) || 0);
  return `${n < 0 ? '-' : ''}₲ ${withThousands(Math.abs(n).toString())}`;
}

// Formatea un número con decimales al estilo local: 1234.5 → "1.234,50"
export function formatNumber(value, decimals = 2) {
  const n = Number(value) || 0;
  const [intPart, decPart] = Math.abs(n).toFixed(decimals).split('.');
  const sign = n < 0 ? '-' : '';
  return decPart ? `${sign}${withThousands(intPart)},${decPart}` : `${sign}${withThousands(intPart)}`;
}

// Cotización en guaraníes: con decimales si vale poco (1 ARS = ₲ 7,30), sin decimales si no
export function formatRate(value) {
  return value < 100 ? `₲ ${formatNumber(value, 2)}` : formatGs(value);
}

// Fecha como DD/MM/AAAA
export function formatDate(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${date.getFullYear()}`;
}

// Fecha de hoy en formato YYYY-MM-DD
export function today() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}
