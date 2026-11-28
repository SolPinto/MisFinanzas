import React, { useState } from 'react';
import {
  Alert,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useCameraPermissions } from 'expo-camera';
import CameraCapture from '../components/CameraCapture';
import ChipSelector from '../components/ChipSelector';
import MovementItem from '../components/MovementItem';
import { useExpenses } from '../context/ExpenseContext';
import { today } from '../utils/format';

const TYPES = [
  { value: 'Expense', label: 'Gasto' },
  { value: 'Income', label: 'Ingreso' },
];
const CATEGORIES = ['Comida', 'Transporte', 'Servicios', 'Salud', 'Estudio', 'Sueldo', 'Otros'].map(
  (cat) => ({ value: cat, label: cat })
);

export default function AddMovementScreen({ navigation }) {
  const { expenses, addExpense } = useExpenses();

  // Estado del formulario
  const [type, setType] = useState('Expense');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(today());

  // Estado de la cámara
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [receiptUri, setReceiptUri] = useState(null);

  // Permiso contextual: se solicita solo cuando el usuario pulsa "Adjuntar comprobante"
  const handleAttachReceipt = async () => {
    if (!permission?.granted) {
      const { granted } = await requestPermission();
      if (!granted) {
        Alert.alert('Permiso requerido', 'Se necesita la cámara para adjuntar comprobantes.');
        return;
      }
    }
    setShowCamera(true);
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
  };

  if (showCamera) {
    return <CameraCapture onCapture={handleCapture} onCancel={() => setShowCamera(false)} />;
  }

  const lastMovements = [...expenses].reverse().slice(0, 3);

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>
      <ChipSelector options={TYPES} selected={type} onSelect={setType} activeColor='#964B00' large />

      <Text style={styles.title}>Agregar {type === 'Expense' ? 'gasto' : 'ingreso'}</Text>

      <View style={styles.box}>
        <TextInput style={styles.input} placeholder='Descripción' value={name} onChangeText={setName} />
        <TextInput
          style={styles.input}
          placeholder='Monto (₲)'
          keyboardType='numeric'
          value={amount}
          onChangeText={setAmount}
        />
        <ChipSelector options={CATEGORIES} selected={category} onSelect={setCategory} />
        <TextInput
          style={styles.input}
          placeholder='Fecha (AAAA-MM-DD)'
          value={date}
          onChangeText={setDate}
        />

        <TouchableOpacity style={styles.receiptBtn} onPress={handleAttachReceipt}>
          <Text style={styles.receiptBtnText}>
            {receiptUri ? '☑ Comprobante adjunto' : '📷 Adjuntar comprobante'}
          </Text>
        </TouchableOpacity>
        {receiptUri && (
          <Image source={{ uri: receiptUri }} style={styles.receiptThumbnail} resizeMode='cover' />
        )}

        <Button title='Guardar' onPress={handleSave} />
      </View>

      <Text style={styles.title}>Últimos movimientos</Text>
      {lastMovements.length === 0 ? (
        <Text style={styles.empty}>Todavía no hay movimientos.</Text>
      ) : (
        lastMovements.map((item) => (
          <MovementItem
            key={item.id}
            movement={item}
            onPress={() =>
              navigation.navigate('Movimientos', { screen: 'MovementDetail', params: { id: item.id } })
            }
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 24 },
  box: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  title: { fontSize: 22, fontWeight: 'bold', marginVertical: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    width: '100%',
  },
  receiptBtn: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  receiptBtnText: { color: '#007AFF', fontWeight: '500' },
  receiptThumbnail: { width: '100%', height: 120, borderRadius: 8, marginBottom: 10 },
  empty: { color: '#555' },
});
