import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCameraPermissions } from 'expo-camera';
import CameraCapture from '../components/CameraCapture';
import ChipSelector from '../components/ChipSelector';
import ScreenHeader from '../components/ScreenHeader';
import ContentSheet from '../components/ContentSheet';
import { useExpenses } from '../context/ExpenseContext';
import { today } from '../utils/format';
import { CATEGORIES, MOVEMENT_TYPES } from '../constants/movements';
import { COLORS } from '../constants/theme';

export default function AddMovementScreen({ navigation, route }) {
  const { addExpense } = useExpenses();

  // Estado del formulario
  const [type, setType] = useState('Expense');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(today());

  // Estado de la cámara
  const [, requestPermission, getPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [receiptUri, setReceiptUri] = useState(null);

  // Si se llega desde un acceso rápido de Inicio ("Gasto" o "Ingreso"), se preselecciona el tipo
  useEffect(() => {
    if (route.params?.type) setType(route.params.type);
  }, [route.params?.type]);

  // Permiso contextual: se solicita solo cuando el usuario pulsa "Adjuntar comprobante".
  // Si fue bloqueado (canAskAgain = false), solo se puede activar desde los ajustes del sistema.
  const handleAttachReceipt = async () => {
    let current = await getPermission();
    if (!current.granted && current.canAskAgain) {
      current = await requestPermission();
    }
    if (current?.granted) {
      setShowCamera(true);
      return;
    }

    if (current?.canAskAgain === false) {
      Alert.alert(
        'Cámara bloqueada',
        'Para adjuntar la foto del comprobante, activá el permiso de cámara en los ajustes.',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Abrir ajustes', onPress: () => Linking.openSettings() },
        ],
      );
    } else {
      Alert.alert(
        'Permiso necesario',
        'Usamos la cámara solo para fotografiar comprobantes. Podés guardar el movimiento sin foto.',
      );
    }
  };

  const handleCapture = (uri) => {
    setReceiptUri(uri);
    setShowCamera(false);
  };

  const handleSave = () => {
    if (!name.trim() || !amount.trim() || !category || !date.trim()) {
      Alert.alert('Campos incompletos', 'Completá descripción, monto, categoría y fecha.');
      return;
    }
    if (isNaN(Number(amount)) || Number(amount) <= 0) {
      Alert.alert('Monto inválido', 'Ingresá un monto mayor a cero.');
      return;
    }
    addExpense({ type, name: name.trim(), amount, category, date, receiptUri });
    setName('');
    setAmount('');
    setCategory('');
    setDate(today());
    setReceiptUri(null);
    navigation.navigate('Inicio');
  };

  if (showCamera) {
    return <CameraCapture onCapture={handleCapture} onCancel={() => setShowCamera(false)} />;
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps='handled'>
      <ScreenHeader title='Nuevo movimiento' subtitle='Registrá un gasto o un ingreso'>
        <View style={styles.segment}>
          {MOVEMENT_TYPES.map((option) => {
            const active = option.value === type;
            return (
              <Pressable
                key={option.value}
                style={[styles.segmentBtn, active && styles.segmentBtnActive]}
                onPress={() => setType(option.value)}
              >
                <Text style={[styles.segmentText, active && styles.segmentTextActive]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScreenHeader>

      <ContentSheet>
        <View style={styles.card}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={styles.input}
            placeholder='Ej.: Supermercado'
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Monto</Text>
          <TextInput
            style={[styles.input, styles.amountInput]}
            placeholder='₲ 0'
            keyboardType='numeric'
            value={amount}
            onChangeText={setAmount}
          />

          <Text style={styles.label}>Categoría</Text>
          <ChipSelector
            options={CATEGORIES}
            selected={category}
            onSelect={setCategory}
            activeColor={COLORS.primary}
          />

          <Text style={styles.label}>Fecha</Text>
          <TextInput
            style={styles.input}
            placeholder='AAAA-MM-DD'
            value={date}
            onChangeText={setDate}
          />

          <Pressable style={styles.receiptBtn} onPress={handleAttachReceipt}>
            <Ionicons
              name={receiptUri ? 'checkmark-circle' : 'camera-outline'}
              size={20}
              color={COLORS.primary}
            />
            <Text style={styles.receiptBtnText}>
              {receiptUri ? 'Comprobante adjunto' : 'Adjuntar comprobante'}
            </Text>
          </Pressable>
          {receiptUri && (
            <Image
              source={{ uri: receiptUri }}
              style={styles.receiptThumbnail}
              resizeMode='cover'
            />
          )}

          <Pressable style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveText}>Guardar {type === 'Expense' ? 'gasto' : 'ingreso'}</Text>
          </Pressable>
        </View>
      </ContentSheet>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  segment: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 24,
    padding: 4,
    marginTop: 16,
  },
  segmentBtn: { flex: 1, paddingVertical: 10, borderRadius: 20, alignItems: 'center' },
  segmentBtnActive: { backgroundColor: COLORS.card },
  segmentText: { color: COLORS.onHeader, fontWeight: '600' },
  segmentTextActive: { color: COLORS.primary },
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
  receiptBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    backgroundColor: COLORS.cardSoft,
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  receiptBtnText: { color: COLORS.primary, fontWeight: '600' },
  receiptThumbnail: { width: '100%', height: 140, borderRadius: 10, marginBottom: 12 },
  saveBtn: {
    backgroundColor: COLORS.highlight,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  saveText: { color: COLORS.primary, fontWeight: 'bold', fontSize: 16 },
});
