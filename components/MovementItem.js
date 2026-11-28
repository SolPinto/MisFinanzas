import React from 'react';
import { View, Text, Pressable, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatGs } from '../utils/format';
import { COLORS } from '../constants/theme';
import { getCategoryIcon } from '../constants/movements';

// Fila de un movimiento: ícono de categoría, descripción, fecha, comprobante y monto
export default function MovementItem({ movement, onPress }) {
  const isIncome = movement.type === 'Income';

  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={styles.iconCircle}>
        <Ionicons name={getCategoryIcon(movement.category)} size={20} color={COLORS.primary} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {movement.name}
        </Text>
        <Text style={styles.meta}>
          {movement.category} · {movement.date}
        </Text>
      </View>
      {movement.receiptUri && <Image source={{ uri: movement.receiptUri }} style={styles.thumb} />}
      <Text style={[styles.amount, { color: isIncome ? COLORS.income : COLORS.expense }]}>
        {isIncome ? '+' : '-'}
        {formatGs(movement.amount)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    marginBottom: 10,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  meta: { color: COLORS.muted, marginTop: 2, fontSize: 12 },
  thumb: { width: 36, height: 36, borderRadius: 6, marginHorizontal: 8 },
  amount: { fontWeight: 'bold' },
});
