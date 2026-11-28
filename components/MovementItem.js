import React from 'react';
import { View, Text, Pressable, Image, StyleSheet } from 'react-native';
import { formatGs } from '../utils/format';
import { COLORS } from '../constants/theme';

// Fila de un movimiento: descripción, categoría, fecha, miniatura del comprobante y monto
export default function MovementItem({ movement, onPress }) {
  const isIncome = movement.type === 'Income';

  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={styles.info}>
        <Text style={styles.name}>{movement.name}</Text>
        <Text style={styles.meta}>
          {movement.category} · {movement.date}
        </Text>
      </View>
      {movement.receiptUri && <Image source={{ uri: movement.receiptUri }} style={styles.thumb} />}
      <Text style={isIncome ? styles.income : styles.expense}>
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
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    elevation: 1,
  },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#111' },
  meta: { color: '#666', marginTop: 2 },
  thumb: { width: 40, height: 40, borderRadius: 6, marginHorizontal: 8 },
  income: { color: COLORS.income, fontWeight: 'bold' },
  expense: { color: COLORS.expense, fontWeight: 'bold' },
});
