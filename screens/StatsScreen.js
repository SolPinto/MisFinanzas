import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import ContentSheet from '../components/ContentSheet';
import { useExpenses } from '../context/ExpenseContext';
import { formatGs } from '../utils/format';
import { getExpensesByCategory, getTotals } from '../utils/movements';
import { getCategoryIcon } from '../constants/movements';
import { COLORS } from '../constants/theme';

export default function StatsScreen() {
  const { expenses } = useExpenses();
  const categorias = getExpensesByCategory(expenses);
  const { expense } = getTotals(expenses);

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <ScreenHeader title='Estadísticas' subtitle='Total gastado'>
        <Text style={styles.total}>{formatGs(expense)}</Text>
      </ScreenHeader>

      <ContentSheet>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Gastos por categoría</Text>
          {categorias.length === 0 ? (
            <Text style={styles.empty}>Todavía no hay gastos.</Text>
          ) : (
            categorias.map(({ category, amount, percent }) => (
              <View key={category} style={styles.item}>
                <View style={styles.iconCircle}>
                  <Ionicons name={getCategoryIcon(category)} size={18} color={COLORS.primary} />
                </View>
                <View style={styles.itemBody}>
                  <View style={styles.itemHeader}>
                    <Text style={styles.cat}>{category}</Text>
                    <Text style={styles.amount}>{formatGs(amount)}</Text>
                  </View>
                  <View style={styles.barBg}>
                    <View style={[styles.bar, { width: `${percent}%` }]} />
                  </View>
                  <Text style={styles.percent}>{percent}% del total</Text>
                </View>
              </View>
            ))
          )}
        </View>
      </ContentSheet>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  total: { color: COLORS.onHeader, fontSize: 30, fontWeight: 'bold', marginTop: 4 },
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 20,
  },
  cardTitle: { fontSize: 19, color: COLORS.primary, marginBottom: 16 },
  empty: { color: COLORS.muted },
  item: { flexDirection: 'row', marginBottom: 16 },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemBody: { flex: 1 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  cat: { fontWeight: '600', color: COLORS.text },
  amount: { color: COLORS.text },
  barBg: { height: 8, backgroundColor: COLORS.accentSoft, borderRadius: 4 },
  bar: { height: 8, backgroundColor: COLORS.primary, borderRadius: 4 },
  percent: { color: COLORS.muted, fontSize: 12, marginTop: 4 },
});
