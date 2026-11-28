import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import ChipSelector from '../components/ChipSelector';
import { useProducts } from '../context/ProductsContext';
import { today } from '../utils/format';
import { INVESTMENT_TYPES, PRODUCT_KINDS } from '../constants/products';
import { COLORS } from '../constants/theme';

// Formulario para cargar una inversión, un ahorro programado o un préstamo
export default function ProductFormScreen({ navigation, route }) {
  const { kind } = route.params;
  const info = PRODUCT_KINDS[kind];
  const { addProduct } = useProducts();

  const [name, setName] = useState('');
  const [entity, setEntity] = useState('');
  const [investmentType, setInvestmentType] = useState('CDA');
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [termMonths, setTermMonths] = useState('');
  const [monthly, setMonthly] = useState('');
  const [startDate, setStartDate] = useState(today());

  const isPositiveOrEmpty = (value) => value.trim() === '' || Number(value.replace(',', '.')) > 0;

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Falta el nombre', `Escribí un nombre para identificar este ${info.singular}.`);
      return;
    }
    if (!(Number(amount) > 0)) {
      Alert.alert('Monto inválido', `Ingresá el ${info.amountLabel.toLowerCase()} (mayor a cero).`);
      return;
    }
    if (![rate, termMonths, monthly].every(isPositiveOrEmpty)) {
      Alert.alert(
        'Datos inválidos',
        'La tasa, el plazo y la cuota tienen que ser números mayores a cero.',
      );
      return;
    }

    addProduct({
      kind,
      name: name.trim(),
      entity: entity.trim(),
      investmentType: kind === 'investment' ? investmentType : null,
      amount,
      rate: rate.replace(',', '.'),
      termMonths,
      monthly: info.monthlyLabel ? monthly : '',
      startDate,
    });
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>
      <View style={styles.card}>
        {kind === 'investment' ? (
          <>
            <Text style={styles.label}>Tipo de inversión</Text>
            <ChipSelector
              options={INVESTMENT_TYPES}
              selected={investmentType}
              onSelect={setInvestmentType}
            />
          </>
        ) : null}

        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          placeholder={kind === 'loan' ? 'Ej.: Préstamo personal' : 'Ej.: CDA a 12 meses'}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Entidad</Text>
        <TextInput
          style={styles.input}
          placeholder='Ej.: Banco, cooperativa, financiera'
          value={entity}
          onChangeText={setEntity}
        />

        <Text style={styles.label}>{info.amountLabel} (₲)</Text>
        <TextInput
          style={[styles.input, styles.amountInput]}
          placeholder='₲ 0'
          keyboardType='numeric'
          value={amount}
          onChangeText={setAmount}
        />

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Tasa anual (%)</Text>
            <TextInput
              style={styles.input}
              placeholder='Ej.: 8,5'
              keyboardType='decimal-pad'
              value={rate}
              onChangeText={setRate}
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Plazo (meses)</Text>
            <TextInput
              style={styles.input}
              placeholder='Ej.: 12'
              keyboardType='numeric'
              value={termMonths}
              onChangeText={setTermMonths}
            />
          </View>
        </View>

        {info.monthlyLabel ? (
          <>
            <Text style={styles.label}>{info.monthlyLabel} (₲)</Text>
            <TextInput
              style={styles.input}
              placeholder='₲ 0'
              keyboardType='numeric'
              value={monthly}
              onChangeText={setMonthly}
            />
          </>
        ) : null}

        <Text style={styles.label}>Fecha de inicio</Text>
        <TextInput
          style={styles.input}
          placeholder='AAAA-MM-DD'
          value={startDate}
          onChangeText={setStartDate}
        />

        <Pressable style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>Guardar</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 32 },
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 20,
  },
  label: { color: COLORS.muted, fontSize: 13, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
    color: COLORS.text,
  },
  amountInput: { fontSize: 20, fontWeight: 'bold' },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  saveBtn: {
    backgroundColor: COLORS.highlight,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  saveText: { color: COLORS.primary, fontWeight: 'bold', fontSize: 16 },
});
