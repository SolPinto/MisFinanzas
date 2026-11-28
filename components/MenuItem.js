import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

// Fila de menú: ícono, texto (con detalle opcional) y flecha
export default function MenuItem({ icon, label, detail, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Ionicons name={icon} size={26} color={COLORS.primary} style={styles.icon} />
      <View style={styles.texts}>
        <Text style={styles.label}>{label}</Text>
        {detail ? <Text style={styles.detail}>{detail}</Text> : null}
      </View>
      <Ionicons name='chevron-forward' size={20} color={COLORS.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  icon: { width: 40 },
  texts: { flex: 1 },
  label: { fontSize: 17, color: COLORS.text },
  detail: { fontSize: 13, color: COLORS.muted, marginTop: 2 },
});
