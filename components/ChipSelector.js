import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Grupo de botones tipo "chip" para elegir una opción.
// options: [{ value, label }]  ·  selected: value elegido  ·  onSelect(value)
// large: chips más grandes (se usa para elegir Gasto / Ingreso)
export default function ChipSelector({ options, selected, onSelect, activeColor = '#007AFF', large = false }) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const isActive = option.value === selected;
        return (
          <TouchableOpacity
            key={option.value}
            style={[styles.chip, large && styles.chipLarge, isActive && { backgroundColor: activeColor, borderColor: activeColor }]}
            onPress={() => onSelect(option.value)}
          >
            <Text style={[styles.text, isActive && styles.textActive]}>{option.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f6f6f6',
  },
  chipLarge: { paddingVertical: 8, paddingHorizontal: 24, borderRadius: 20 },
  text: { color: '#222', fontWeight: '500', fontSize: 15 },
  textActive: { color: '#fff' },
});
