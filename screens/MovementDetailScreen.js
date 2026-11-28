import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useExpenses } from '../context/ExpenseContext';
import { formatGs } from '../utils/format';
import { COLORS } from '../constants/theme';

export default function MovementDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const { expenses, deleteExpense } = useExpenses();
  const item = expenses.find((e) => e.id === id);

  if (!item) {
    return (
      <View style={styles.center}>
        <Text>El movimiento ya no existe.</Text>
      </View>
    );
  }

  const handleDelete = () => {
    deleteExpense(item.id);
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.type}>
          {item.type === 'Income' ? 'Ingreso' : 'Gasto'}
        </Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={item.type === 'Income' ? styles.income : styles.expense}>
          {formatGs(item.amount)}
        </Text>
        <Text style={styles.info}>Categoría: {item.category}</Text>
        <Text style={styles.info}>Fecha: {item.date}</Text>

        <Text style={styles.section}>Comprobante</Text>
        {item.receiptUri ? (
          <Image
            source={{ uri: item.receiptUri }}
            style={styles.receipt}
            resizeMode='contain'
          />
        ) : (
          <Text style={styles.noReceipt}>Sin comprobante adjunto.</Text>
        )}

        <Pressable style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={styles.deleteText}>Eliminar</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: COLORS.card, borderRadius: 18, padding: 20, elevation: 3 },
  type: { color: COLORS.muted },
  name: { fontSize: 24, fontWeight: 'bold', color: COLORS.text, marginVertical: 4 },
  income: { fontSize: 22, fontWeight: 'bold', color: COLORS.income, marginBottom: 10 },
  expense: { fontSize: 22, fontWeight: 'bold', color: COLORS.expense, marginBottom: 10 },
  info: { fontSize: 16, color: COLORS.text, marginBottom: 4 },
  section: { fontSize: 16, fontWeight: 'bold', marginTop: 16, marginBottom: 8 },
  receipt: { width: '100%', height: 300, borderRadius: 8, backgroundColor: COLORS.background },
  noReceipt: { color: COLORS.muted },
  deleteBtn: {
    marginTop: 20,
    backgroundColor: COLORS.danger,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteText: { color: '#fff', fontWeight: 'bold' },
});
