import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Tarjeta blanca con un título y un valor destacado (balance, ingresos, gastos)
export default function SummaryCard({ label, value, valueStyle, style }) {
  return (
    <View style={[styles.card, style]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, valueStyle]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    elevation: 2,
  },
  label: { color: '#666', marginBottom: 6 },
  value: { fontSize: 18, fontWeight: 'bold', color: '#111' },
});
