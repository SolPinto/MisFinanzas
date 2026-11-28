import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

// Botón central de la barra de pestañas: círculo lima con un "+" para agregar un movimiento
export default function AddTabButton({ onPress }) {
  return (
    <Pressable style={styles.wrapper} onPress={onPress} accessibilityLabel='Agregar movimiento'>
      <View style={styles.circle}>
        <Ionicons name='add' size={34} color={COLORS.primary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, alignItems: 'center' },
  circle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.highlight,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -24,
    borderWidth: 4,
    borderColor: COLORS.background,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});
