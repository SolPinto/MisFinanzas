import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';
import { formatRate } from '../utils/format';

// Tabla de cotizaciones al estilo de las apps bancarias.
// columns: títulos de las columnas numéricas (ej. ['Compra', 'Venta'])
// rows: [{ key, flag, name, values: [número, ...], onPress }]
export default function RateTable({ title, columns, rows }) {
  return (
    <View style={styles.table}>
      <View style={styles.headerRow}>
        <Text style={[styles.headerText, styles.nameCol]}>{title}</Text>
        {columns.map((column) => (
          <Text key={column} style={[styles.headerText, styles.valueCol]}>
            {column}
          </Text>
        ))}
      </View>

      {rows.map((row, index) => (
        <Pressable
          key={row.key}
          style={[styles.row, index === rows.length - 1 && styles.lastRow]}
          onPress={row.onPress}
        >
          <View style={[styles.nameCol, styles.nameCell]}>
            {row.flag ? <Text style={styles.flag}>{row.flag}</Text> : null}
            <Text style={styles.name} numberOfLines={2}>
              {row.name}
            </Text>
          </View>
          {row.values.map((value, i) => (
            <Text key={columns[i]} style={[styles.value, styles.valueCol]}>
              {formatRate(value).replace('₲ ', '')}
            </Text>
          ))}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  table: {
    backgroundColor: COLORS.cardSoft,
    borderWidth: 1,
    borderColor: COLORS.cardSoftBorder,
    borderRadius: 16,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.border,
  },
  headerText: { fontWeight: 'bold', color: COLORS.text },
  nameCol: { flex: 1 },
  valueCol: { width: 78, textAlign: 'right' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardSoftBorder,
  },
  lastRow: { borderBottomWidth: 0 },
  nameCell: { flexDirection: 'row', alignItems: 'center' },
  flag: { fontSize: 26, marginRight: 10 },
  name: { color: COLORS.text, flexShrink: 1 },
  value: { color: COLORS.text },
});
