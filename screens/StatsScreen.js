import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useExpenses } from '../context/ExpenseContext';
import { formatGs } from '../utils/format';
import { getExpensesByCategory } from '../utils/movements';
import { COLORS } from '../constants/theme';

export default function StatsScreen() {
  const { expenses } = useExpenses();
  const categorias = getExpensesByCategory(expenses);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estadísticas</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Gastos por categoría</Text>
        {categorias.length === 0 ? (
          <Text style={styles.empty}>Todavía no hay gastos.</Text>
        ) : (
          categorias.map(({ category, amount, percent }) => (
            <View key={category} style={styles.item}>
              <View style={styles.itemHeader}>
                <Text style={styles.cat}>{category}</Text>
                <Text>
                  {formatGs(amount)} ({percent}%)
                </Text>
              </View>
              <View style={styles.barBg}>
                <View style={[styles.bar, { width: `${percent}%` }]} />
              </View>
            </View>
          ))
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginBottom: 16 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, elevation: 2 },
  label: { fontWeight: 'bold', marginBottom: 12 },
  empty: { color: '#666' },
  item: { marginBottom: 12 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  cat: { fontWeight: '500' },
  barBg: { height: 8, backgroundColor: '#eee', borderRadius: 4 },
  bar: { height: 8, backgroundColor: COLORS.primary, borderRadius: 4 },
});
