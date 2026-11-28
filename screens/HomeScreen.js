import React, { useState } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import ContentSheet from '../components/ContentSheet';
import SectionTitle from '../components/SectionTitle';
import QuickAction from '../components/QuickAction';
import SummaryCard from '../components/SummaryCard';
import MovementItem from '../components/MovementItem';
import { useExpenses } from '../context/ExpenseContext';
import { useProducts } from '../context/ProductsContext';
import { formatGs } from '../utils/format';
import { getTotals } from '../utils/movements';
import { getProductTotals } from '../utils/products';
import { COLORS } from '../constants/theme';
import { USER_NAME } from '../constants/user';

export default function HomeScreen({ navigation }) {
  const { expenses, storageError } = useExpenses();
  const { products } = useProducts();
  const [showBalance, setShowBalance] = useState(true);

  const { income, expense, balance } = getTotals(expenses);
  const { assets, debts } = getProductTotals(products);
  // Patrimonio neto: lo que tenés (balance + inversiones + ahorros) menos lo que debés
  const netWorth = balance + assets - debts;
  const lastMovements = [...expenses].reverse().slice(0, 5);
  const show = (value) => (showBalance ? formatGs(value) : '₲ ••••••');

  const openDetail = (id) =>
    navigation.navigate('Movimientos', { screen: 'MovementDetail', params: { id } });

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <ScreenHeader>
        <View style={styles.topRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{USER_NAME.charAt(0).toUpperCase()}</Text>
          </View>
          <View>
            <Text style={styles.hello}>Hola,</Text>
            <Text style={styles.name}>{USER_NAME.toUpperCase()}</Text>
          </View>
        </View>
      </ScreenHeader>

      <ContentSheet>
        {storageError ? <Text style={styles.error}>{storageError}</Text> : null}

        <SectionTitle title='Accesos rápidos' />
        <View style={styles.actionsRow}>
          <QuickAction
            icon='remove-circle-outline'
            title='Gasto'
            subtitle='Registrá uno'
            onPress={() => navigation.navigate('Agregar', { type: 'Expense' })}
          />
          <QuickAction
            icon='add-circle-outline'
            title='Ingreso'
            subtitle='Sumá uno'
            onPress={() => navigation.navigate('Agregar', { type: 'Income' })}
          />
          <QuickAction
            icon='cash-outline'
            title='Divisas'
            subtitle='Cotizaciones'
            onPress={() => navigation.navigate('Cotizaciones')}
          />
          <QuickAction
            icon='pie-chart-outline'
            title='Resumen'
            subtitle='Por categoría'
            onPress={() => navigation.navigate('Más', { screen: 'Stats' })}
          />
        </View>

        <SectionTitle
          title='Mi balance'
          right={
            <Pressable onPress={() => setShowBalance(!showBalance)} hitSlop={10}>
              <Ionicons
                name={showBalance ? 'eye-outline' : 'eye-off-outline'}
                size={26}
                color={COLORS.primary}
              />
            </Pressable>
          }
        />
        <SummaryCard
          icon='wallet-outline'
          label='Balance disponible'
          value={show(balance)}
          valueStyle={[styles.balance, balance < 0 && { color: COLORS.expense }]}
        />
        <View style={styles.row}>
          <SummaryCard
            style={styles.half}
            vertical
            icon='arrow-down-outline'
            iconColor={COLORS.income}
            label='Ingresos'
            value={show(income)}
            valueStyle={styles.small}
          />
          <SummaryCard
            style={styles.half}
            vertical
            icon='arrow-up-outline'
            iconColor={COLORS.expense}
            label='Gastos'
            value={show(expense)}
            valueStyle={styles.small}
          />
        </View>

        <SectionTitle
          title='Mi patrimonio'
          right={
            <Pressable onPress={() => navigation.navigate('Más')} style={styles.linkRow}>
              <Text style={styles.link}>Ver detalle</Text>
              <Ionicons name='chevron-forward' size={18} color={COLORS.primary} />
            </Pressable>
          }
        />
        <SummaryCard
          icon='stats-chart-outline'
          label='Patrimonio neto'
          value={show(netWorth)}
          valueStyle={[styles.balance, netWorth < 0 && { color: COLORS.expense }]}
        />
        <View style={styles.row}>
          <SummaryCard
            style={styles.half}
            vertical
            icon='trending-up-outline'
            iconColor={COLORS.income}
            label='Inversiones y ahorros'
            value={show(assets)}
            valueStyle={styles.small}
          />
          <SummaryCard
            style={styles.half}
            vertical
            icon='card-outline'
            iconColor={COLORS.expense}
            label='Préstamos'
            value={show(debts)}
            valueStyle={styles.small}
          />
        </View>

        <SectionTitle
          title='Últimos movimientos'
          right={
            <Pressable onPress={() => navigation.navigate('Movimientos')} style={styles.linkRow}>
              <Text style={styles.link}>Ver todos</Text>
              <Ionicons name='chevron-forward' size={18} color={COLORS.primary} />
            </Pressable>
          }
        />
        {lastMovements.length === 0 ? (
          <Text style={styles.empty}>
            Todavía no hay movimientos. Tocá “Gasto” o “Ingreso” para empezar.
          </Text>
        ) : (
          lastMovements.map((item) => (
            <MovementItem key={item.id} movement={item} onPress={() => openDetail(item.id)} />
          ))
        )}
      </ContentSheet>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.card,
    borderWidth: 2,
    borderColor: COLORS.highlight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: { color: COLORS.primary, fontSize: 22, fontWeight: 'bold' },
  hello: { color: COLORS.onHeader, fontSize: 18 },
  name: { color: COLORS.onHeader, fontSize: 24, fontWeight: 'bold' },
  error: {
    backgroundColor: '#fdecea',
    color: COLORS.expense,
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  actionsRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  balance: { fontSize: 26, color: COLORS.text },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  small: { fontSize: 17 },
  linkRow: { flexDirection: 'row', alignItems: 'center' },
  link: { color: COLORS.primary, fontSize: 16 },
  empty: { color: COLORS.muted },
});
