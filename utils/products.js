import { PRODUCT_KINDS } from '../constants/products';

const sum = (list) => list.reduce((acc, p) => acc + Number(p.amount), 0);

// Total por tipo, activos (lo que tenés) y deudas (lo que debés)
export function getProductTotals(products) {
  const byKind = {};
  Object.keys(PRODUCT_KINDS).forEach((kind) => {
    byKind[kind] = sum(products.filter((p) => p.kind === kind));
  });

  const assets = Object.keys(PRODUCT_KINDS)
    .filter((kind) => PRODUCT_KINDS[kind].isAsset)
    .reduce((acc, kind) => acc + byKind[kind], 0);
  const debts = Object.keys(PRODUCT_KINDS)
    .filter((kind) => !PRODUCT_KINDS[kind].isAsset)
    .reduce((acc, kind) => acc + byKind[kind], 0);

  return { byKind, assets, debts };
}

// Interés estimado al vencimiento con interés simple: monto × tasa anual × (meses / 12)
export function getEstimatedInterest(product) {
  const amount = Number(product.amount) || 0;
  const rate = Number(product.rate) || 0;
  const months = Number(product.termMonths) || 0;
  return (amount * (rate / 100) * months) / 12;
}
