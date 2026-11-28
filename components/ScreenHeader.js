import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

// Encabezado azul de las pestañas. children va debajo del título.
// compact: menos espacio arriba, para pantallas que ya tienen la barra de navegación
export default function ScreenHeader({ title, subtitle, children, compact = false }) {
  return (
    <View style={[styles.header, compact && styles.compact]}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 56,
    paddingHorizontal: 20,
    paddingBottom: 48,
  },
  compact: { paddingTop: 8 },
  title: { fontSize: 24, fontWeight: 'bold', color: COLORS.onHeader },
  subtitle: { color: COLORS.onHeaderMuted, marginTop: 4 },
});
