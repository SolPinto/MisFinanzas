// Cálculos sobre la lista de movimientos (sin estado: reciben la lista y devuelven el resultado)

const sumAmounts = (list) => list.reduce((acc, m) => acc + Number(m.amount), 0);

// Totales de ingresos, gastos y balance
export function getTotals(movements) {
  const income = sumAmounts(movements.filter((m) => m.type === 'Income'));
  const expense = sumAmounts(movements.filter((m) => m.type === 'Expense'));
  return { income, expense, balance: income - expense };
}

// Gastos agrupados por categoría, de mayor a menor: [{ category, amount, percent }]
export function getExpensesByCategory(movements) {
  const expenses = movements.filter((m) => m.type === 'Expense');
  const total = sumAmounts(expenses);

  const byCategory = expenses.reduce((acc, m) => {
    acc[m.category] = (acc[m.category] || 0) + Number(m.amount);
    return acc;
  }, {});

  return Object.entries(byCategory)
    .map(([category, amount]) => ({
      category,
      amount,
      percent: total ? Math.round((amount / total) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}
