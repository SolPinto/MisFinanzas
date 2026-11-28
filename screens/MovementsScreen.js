import React from 'react';
import { FlatList, Text, StyleSheet } from 'react-native';
import MovementItem from '../components/MovementItem';
import { useExpenses } from '../context/ExpenseContext';
import { COLORS } from '../constants/theme';

export default function MovementsScreen({ navigation }) {
  const { expenses } = useExpenses();

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={[...expenses].reverse()}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={<Text style={styles.empty}>Todavía no hay movimientos.</Text>}
      renderItem={({ item }) => (
        <MovementItem
          movement={item}
          onPress={() => navigation.navigate('MovementDetail', { id: item.id })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
  empty: { textAlign: 'center', marginTop: 40, color: COLORS.muted },
});
