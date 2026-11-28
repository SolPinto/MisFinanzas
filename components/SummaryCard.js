import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

// Tarjeta celeste con ícono, título y un valor destacado (balance, ingresos, gastos).
// vertical: ícono arriba del texto, para tarjetas angostas
export default function SummaryCard({
  icon,
  iconColor = COLORS.primary,
  label,
  value,
  valueStyle,
  style,
  vertical = false,
}) {
  return (
    <View style={[styles.card, vertical && styles.cardVertical, style]}>
      {icon ? (
        <View style={[styles.iconBox, vertical && styles.iconBoxVertical]}>
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>
      ) : null}
      <View style={styles.texts}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.value, valueStyle]} numberOfLines={1}>
          {value}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardSoft,
    borderWidth: 1,
    borderColor: COLORS.cardSoftBorder,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  cardVertical: { flexDirection: 'column', alignItems: 'flex-start' },
  iconBoxVertical: { marginRight: 0, marginBottom: 10 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  texts: { flexShrink: 1 },
  label: { color: COLORS.muted, marginBottom: 2, fontSize: 13 },
  value: { fontSize: 18, fontWeight: 'bold', color: COLORS.text },
});
