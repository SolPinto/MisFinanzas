import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { formatRate } from '../utils/format';
import { COLORS } from '../constants/theme';

// Fila de la lista de cotizaciones: bandera, moneda y valor en guaraníes
export default function CurrencyItem({ flag, code, name, value, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Text style={styles.flag}>{flag}</Text>
      <View style={styles.info}>
        <Text style={styles.code}>{code}</Text>
        <Text style={styles.name}>{name}</Text>
      </View>
      <Text style={styles.value}>{formatRate(value)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    elevation: 1,
  },
  flag: { fontSize: 28, marginRight: 12 },
  info: { flex: 1 },
  code: { fontSize: 16, fontWeight: 'bold', color: COLORS.text },
  name: { color: COLORS.muted, marginTop: 2 },
  value: { fontSize: 16, fontWeight: 'bold', color: COLORS.text },
});
