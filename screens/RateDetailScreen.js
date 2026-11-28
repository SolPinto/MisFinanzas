import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView } from 'react-native';
import { formatGs, formatNumber, formatRate } from '../utils/format';
import { COLORS } from '../constants/theme';

// Conversor: moneda extranjera ↔ guaraníes, con la cotización recibida desde la lista
export default function RateDetailScreen({ route }) {
  const { rate, updatedAt } = route.params;
  const [amount, setAmount] = useState('1');
  const [toGuaranies, setToGuaranies] = useState(true); // true: X → ₲, false: ₲ → X

  const number = Number(amount.replace(',', '.')) || 0;
  const result = toGuaranies ? formatGs(number * rate.value) : `${formatNumber(number / rate.value)} ${rate.code}`;

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>
      <View style={styles.card}>
        <Text style={styles.flag}>{rate.flag}</Text>
        <Text style={styles.title}>{rate.name}</Text>
        <Text style={styles.rate}>
          1 {rate.code} = {formatRate(rate.value)}
        </Text>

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

        <Text style={styles.label}>Resultado</Text>
        <Text style={styles.result}>{result}</Text>

        {updatedAt ? <Text style={styles.updated}>Cotización del {updatedAt}</Text> : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  card: { backgroundColor: COLORS.card, borderRadius: 18, padding: 20, elevation: 3 },
  flag: { fontSize: 48, textAlign: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.text, textAlign: 'center', marginTop: 4 },
  rate: { fontSize: 18, color: COLORS.income, fontWeight: 'bold', textAlign: 'center', marginTop: 6 },
  section: { fontSize: 16, fontWeight: 'bold', marginTop: 24, marginBottom: 8 },
  label: { color: COLORS.muted, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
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
