import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProductItem from '../components/ProductItem';
import SummaryCard from '../components/SummaryCard';
import { useProducts } from '../context/ProductsContext';
import { getProductTotals } from '../utils/products';
import { formatGs } from '../utils/format';
import { PRODUCT_KINDS } from '../constants/products';
import { COLORS } from '../constants/theme';

// Lista de un tipo de producto (inversiones, ahorro programado o préstamos)
export default function ProductsScreen({ navigation, route }) {
  const { kind } = route.params;
  const info = PRODUCT_KINDS[kind];
  const { products, deleteProduct } = useProducts();

  const list = products.filter((p) => p.kind === kind);
  const total = getProductTotals(products).byKind[kind];

  const confirmDelete = (product) => {
    Alert.alert('Eliminar', `¿Eliminar "${product.name}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => deleteProduct(product.id) },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <SummaryCard
        icon={info.icon}
        label={info.isAsset ? `Total en ${info.title.toLowerCase()}` : 'Total adeudado'}
        value={formatGs(total)}
        valueStyle={[styles.total, !info.isAsset && { color: COLORS.expense }]}
      />

      {list.length === 0 ? (
        <Text style={styles.empty}>
          {info.emptyText} {info.help}
        </Text>
      ) : (
        list.map((product) => (
          <ProductItem key={product.id} product={product} onDelete={() => confirmDelete(product)} />
        ))
      )}

      <Pressable style={styles.addBtn} onPress={() => navigation.navigate('ProductForm', { kind })}>
        <Ionicons name='add' size={22} color={COLORS.primary} />
        <Text style={styles.addText}>Agregar {info.singular}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 32 },
  total: { fontSize: 24 },
  empty: { color: COLORS.muted, marginVertical: 12 },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.highlight,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 8,
  },
  addText: { color: COLORS.primary, fontWeight: 'bold', fontSize: 16 },
});
