import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatGs } from '../utils/format';
import { getEstimatedInterest } from '../utils/products';
import { PRODUCT_KINDS } from '../constants/products';
import { COLORS } from '../constants/theme';

// Tarjeta de una inversión, ahorro programado o préstamo
export default function ProductItem({ product, onDelete }) {
  const kind = PRODUCT_KINDS[product.kind];
  const details = [
    product.investmentType,
    product.entity,
    product.rate ? `${String(product.rate).replace('.', ',')}% anual` : null,
    product.termMonths ? `${product.termMonths} meses` : null,
  ].filter(Boolean);
  const interest = product.kind === 'investment' ? getEstimatedInterest(product) : 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <Ionicons name={kind.icon} size={20} color={COLORS.primary} />
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{product.name}</Text>
          {details.length > 0 ? <Text style={styles.meta}>{details.join(' · ')}</Text> : null}
        </View>
        <Pressable onPress={onDelete} hitSlop={10} accessibilityLabel='Eliminar'>
          <Ionicons name='trash-outline' size={20} color={COLORS.muted} />
        </Pressable>
      </View>

      <Text style={styles.amountLabel}>{kind.amountLabel}</Text>
      <Text style={[styles.amount, !kind.isAsset && { color: COLORS.expense }]}>
        {formatGs(product.amount)}
      </Text>

      {product.monthly ? (
        <Text style={styles.extra}>
          {kind.monthlyLabel}: {formatGs(product.monthly)}
        </Text>
      ) : null}
      {interest > 0 ? (
        <Text style={styles.extra}>Interés estimado al vencimiento: {formatGs(interest)}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', color: COLORS.text },
  meta: { color: COLORS.muted, fontSize: 12, marginTop: 2 },
  amountLabel: { color: COLORS.muted, fontSize: 13 },
  amount: { fontSize: 22, fontWeight: 'bold', color: COLORS.text },
  extra: { color: COLORS.text, marginTop: 6 },
});
