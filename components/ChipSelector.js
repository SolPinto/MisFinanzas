import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

// Grupo de botones tipo "chip" para elegir una opción.
// options: [{ value, label }]  ·  selected: value elegido  ·  onSelect(value)
export default function ChipSelector({ options, selected, onSelect, activeColor = COLORS.primary }) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const isActive = option.value === selected;
        return (
          <TouchableOpacity
            key={option.value}
            style={[styles.chip, isActive && { backgroundColor: activeColor, borderColor: activeColor }]}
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
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  text: { color: COLORS.text, fontWeight: '500', fontSize: 15 },
  textActive: { color: '#fff' },
});
