import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView } from 'react-native';
import { formatGs, formatNumber, formatRate } from '../utils/format';
import { COLORS } from '../constants/theme';

// Conversor moneda extranjera ↔ guaraníes, con la cotización recibida desde la tabla.
// Si hay compra y venta: al cambiar dólares a ₲ se usa la COMPRA (lo que te pagan)
// y al cambiar ₲ a dólares se usa la VENTA (lo que te cobran).
export default function RateDetailScreen({ route }) {
  const { rate, updatedAt } = route.params;
  const [amount, setAmount] = useState('1');
  const [toGuaranies, setToGuaranies] = useState(true); // true: X → ₲, false: ₲ → X

  const hasBuySell = rate.compra != null && rate.venta != null;
  const unitValue = hasBuySell ? (toGuaranies ? rate.compra : rate.venta) : rate.value;

  const number = Number(amount.replace(',', '.')) || 0;
  const result = toGuaranies
    ? formatGs(number * unitValue)
    : `${formatNumber(number / unitValue)} ${rate.code}`;

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>
      <View style={styles.card}>
        <Text style={styles.flag}>{rate.flag}</Text>
        <Text style={styles.title}>{rate.name}</Text>

        {hasBuySell ? (
          <View style={styles.buySellRow}>
            <View style={styles.buySellBox}>
              <Text style={styles.label}>Compra</Text>
              <Text style={styles.buySellValue}>{formatRate(rate.compra)}</Text>
            </View>
            <View style={styles.buySellBox}>
              <Text style={styles.label}>Venta</Text>
              <Text style={styles.buySellValue}>{formatRate(rate.venta)}</Text>
            </View>
          </View>
        ) : (
          <Text style={styles.rate}>
            1 {rate.code} = {formatRate(rate.value)}
          </Text>
        )}

        <Text style={styles.section}>Conversor</Text>
        <Text style={styles.label}>{toGuaranies ? `Monto en ${rate.code}` : 'Monto en ₲'}</Text>
        <TextInput
          style={styles.input}
          keyboardType='decimal-pad'
          value={amount}
          onChangeText={setAmount}
          placeholder='0'
        />

        <Pressable style={styles.swapBtn} onPress={() => setToGuaranies(!toGuaranies)}>
          <Text style={styles.swapText}>
            ⇅ {toGuaranies ? `${rate.code} → ₲` : `₲ → ${rate.code}`}
          </Text>
        </Pressable>

        <Text style={styles.label}>
          {hasBuySell
            ? toGuaranies
              ? 'Recibís (a precio de compra)'
              : 'Recibís (a precio de venta)'
            : 'Resultado'}
        </Text>
        <Text style={styles.result}>{result}</Text>

        {updatedAt ? <Text style={styles.updated}>Cotización del {updatedAt}</Text> : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 20,
  },
  flag: { fontSize: 48, textAlign: 'center' },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: 4,
  },
  rate: {
    fontSize: 18,
    color: COLORS.text,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
  },
  buySellRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  buySellBox: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.cardSoft,
    borderWidth: 1,
    borderColor: COLORS.cardSoftBorder,
    borderRadius: 12,
    paddingVertical: 12,
  },
  buySellValue: { fontSize: 18, fontWeight: 'bold', color: COLORS.text },
  section: { fontSize: 18, color: COLORS.primary, marginTop: 24, marginBottom: 8 },
  label: { color: COLORS.muted, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: 12,
    fontSize: 18,
    marginBottom: 12,
  },
  swapBtn: {
    alignSelf: 'center',
    backgroundColor: COLORS.accentSoft,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginBottom: 12,
  },
  swapText: { color: COLORS.primary, fontWeight: '600' },
  result: { fontSize: 26, fontWeight: 'bold', color: COLORS.text },
  updated: { color: COLORS.muted, fontSize: 12, marginTop: 16 },
});
