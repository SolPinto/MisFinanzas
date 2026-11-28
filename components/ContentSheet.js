import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

// "Hoja" clara con esquinas redondeadas que se apoya sobre el encabezado azul
export default function ContentSheet({ children, style }) {
  return <View style={[styles.sheet, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  sheet: {
    flexGrow: 1,
    marginTop: -28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
  },
});
