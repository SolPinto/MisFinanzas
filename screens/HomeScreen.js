import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SummaryCard from '../components/SummaryCard';
import { useExpenses } from '../context/ExpenseContext';
import { formatGs } from '../utils/format';
import { getTotals } from '../utils/movements';
import { COLORS } from '../constants/theme';

export default function HomeScreen() {
  const { expenses, storageError } = useExpenses();

  const { income, expense, balance } = getTotals(expenses);

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>Mis Finanzas</Text>

      {storageError ? <Text style={styles.error}>{storageError}</Text> : null}

      <SummaryCard
        label='Balance actual'
        value={formatGs(balance)}
        valueStyle={[styles.balance, balance < 0 && styles.negative]}
      />

      <View style={styles.row}>
        <SummaryCard
          style={styles.half}
          label='Ingresos'
          value={formatGs(income)}
          valueStyle={styles.income}
        />
        <SummaryCard
          style={styles.half}
          label='Gastos'
          value={formatGs(expense)}
          valueStyle={styles.expense}
        />
      </View>

      <Text style={styles.hint}>{expenses.length} movimiento(s) registrado(s)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 20 },
  appName: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  error: {
    backgroundColor: '#fdecea',
    color: COLORS.expense,
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  balance: { fontSize: 30 },
  negative: { color: COLORS.expense },
  income: { color: COLORS.income },
  expense: { color: COLORS.expense },
  hint: { textAlign: 'center', color: '#555', marginTop: 10 },
});
