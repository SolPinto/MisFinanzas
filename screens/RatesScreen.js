import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import RateTable from '../components/RateTable';
import SectionTitle from '../components/SectionTitle';
import { getDollarQuotes, getExchangeRates } from '../services/exchangeService';
import { DOLARPY_CREDIT_URL, EXCHANGE_API_CREDIT_URL } from '../constants/api';
import { COLORS } from '../constants/theme';

export default function RatesScreen({ navigation }) {
  const [dollar, setDollar] = useState(null); // { quotes, updatedAt }
  const [others, setOthers] = useState(null); // { rates, updatedAt }
  const [dollarError, setDollarError] = useState('');
  const [othersError, setOthersError] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Las dos consultas se hacen en paralelo; si una falla, la otra se muestra igual
  const loadAll = useCallback(async () => {
    const [dollarResult, othersResult] = await Promise.allSettled([
      getDollarQuotes(),
      getExchangeRates(),
    ]);

    if (dollarResult.status === 'fulfilled') {
      setDollar(dollarResult.value);
      setDollarError('');
    } else {
      setDollarError(`No se pudo cargar: ${dollarResult.reason.message}`);
    }

    if (othersResult.status === 'fulfilled') {
      setOthers(othersResult.value);
      setOthersError('');
    } else {
      setOthersError(`No se pudo cargar: ${othersResult.reason.message}`);
    }

    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleRetry = () => {
    setLoading(true);
    loadAll();
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadAll();
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size='large' color={COLORS.primary} />
        <Text style={styles.message}>Cargando cotizaciones...</Text>
      </View>
    );
  }

  // Las dos fuentes fallaron: pantalla de error completa
  if (!dollar && !others) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{dollarError || othersError}</Text>
        <Pressable style={styles.button} onPress={handleRetry}>
          <Text style={styles.buttonText}>REINTENTAR</Text>
        </Pressable>
      </View>
    );
  }

  const dollarRows = (dollar?.quotes || []).map((quote) => ({
    key: quote.id,
    name: quote.name,
    values: [quote.compra, quote.venta],
    onPress: () =>
      navigation.navigate('RateDetail', {
        rate: {
          code: 'USD',
          name: `Dólar · ${quote.name}`,
          flag: '🇺🇸',
          compra: quote.compra,
          venta: quote.venta,
        },
        updatedAt: dollar.updatedAt,
      }),
  }));

  const otherRows = (others?.rates || []).map((rate) => ({
    key: rate.code,
    flag: rate.flag,
    name: rate.name,
    values: [rate.value],
    onPress: () => navigation.navigate('RateDetail', { rate, updatedAt: others.updatedAt }),
  }));

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
    >
      <SectionTitle title='🇺🇸 Dólar' />
      {dollar ? (
        <>
          <RateTable title='Entidad' columns={['Compra', 'Venta']} rows={dollarRows} />
          <Text style={styles.updated}>Actualizado: {dollar.updatedAt}</Text>
        </>
      ) : (
        <InlineError message={dollarError} onRetry={handleRetry} />
      )}

      <SectionTitle title='Otras monedas' />
      {others ? (
        <>
          <RateTable title='Moneda' columns={['Referencial']} rows={otherRows} />
          <Text style={styles.updated}>Cotización de mercado del {others.updatedAt}</Text>
        </>
      ) : (
        <InlineError message={othersError} onRetry={handleRetry} />
      )}

      <Text style={styles.hint}>Tocá una fila para usar el conversor.</Text>
      <View style={styles.footer}>
        <Text style={styles.credit} onPress={() => Linking.openURL(DOLARPY_CREDIT_URL)}>
          Dólar: DolarPy
        </Text>
        <Text style={styles.credit} onPress={() => Linking.openURL(EXCHANGE_API_CREDIT_URL)}>
          Otras monedas: ExchangeRate-API
        </Text>
      </View>
    </ScrollView>
  );
}

// Aviso dentro de una sección cuando solo esa fuente falló
function InlineError({ message, onRetry }) {
  return (
    <View style={styles.inlineError}>
      <Text style={styles.error}>{message}</Text>
      <Pressable onPress={onRetry}>
        <Text style={styles.retryLink}>Reintentar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 32 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  message: { textAlign: 'center', color: COLORS.muted, marginTop: 12 },
  error: { color: COLORS.expense, textAlign: 'center', marginBottom: 12 },
  button: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  updated: { color: COLORS.muted, fontSize: 12, marginTop: -8, marginBottom: 16 },
  inlineError: {
    alignItems: 'center',
    backgroundColor: COLORS.cardSoft,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  retryLink: { color: COLORS.primary, fontWeight: 'bold' },
  hint: { color: COLORS.muted, textAlign: 'center', marginTop: 4 },
  footer: { alignItems: 'center', marginTop: 12, gap: 4 },
  credit: { color: COLORS.primary, fontSize: 12 },
});
