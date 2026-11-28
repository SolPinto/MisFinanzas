import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import CurrencyItem from '../components/CurrencyItem';
import { getExchangeRates } from '../services/exchangeService';
import { EXCHANGE_API_CREDIT_URL } from '../constants/api';
import { COLORS } from '../constants/theme';

export default function RatesScreen({ navigation }) {
  const [rates, setRates] = useState([]);
  const [updatedAt, setUpdatedAt] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadRates = useCallback(async () => {
    setError('');
    try {
      const data = await getExchangeRates();
      setRates(data.rates);
      setUpdatedAt(data.updatedAt);
    } catch (e) {
      setRates([]);
      setError(`No se pudieron cargar las cotizaciones: ${e.message}`);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadRates();
  }, [loadRates]);

  const handleRetry = () => {
    setLoading(true);
    loadRates();
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadRates();
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size='large' />
        <Text style={styles.message}>Cargando cotizaciones...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.button} onPress={handleRetry}>
          <Text style={styles.buttonText}>REINTENTAR</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={rates}
      keyExtractor={(item) => item.code}
      refreshing={refreshing}
      onRefresh={handleRefresh}
      ListHeaderComponent={
        <Text style={styles.header}>
          Cuántos guaraníes vale 1 unidad de cada moneda. Tocá una para convertir.
        </Text>
      }
      ListEmptyComponent={<Text style={styles.message}>No hay cotizaciones para mostrar.</Text>}
      renderItem={({ item }) => (
        <CurrencyItem
          flag={item.flag}
          code={item.code}
          name={item.name}
          value={item.value}
          onPress={() => navigation.navigate('RateDetail', { rate: item, updatedAt })}
        />
      )}
      ListFooterComponent={
        <View style={styles.footer}>
          {updatedAt ? <Text style={styles.updated}>Actualizado: {updatedAt}</Text> : null}
          <Text style={styles.credit} onPress={() => Linking.openURL(EXCHANGE_API_CREDIT_URL)}>
            Tasas por ExchangeRate-API
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  message: { textAlign: 'center', color: COLORS.muted, marginTop: 12 },
  header: { color: COLORS.text, marginBottom: 12 },
  error: { color: COLORS.expense, textAlign: 'center', marginBottom: 12 },
  button: { backgroundColor: COLORS.primary, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  footer: { alignItems: 'center', marginTop: 8, marginBottom: 16 },
  updated: { color: COLORS.muted, fontSize: 12 },
  credit: { color: COLORS.primary, fontSize: 12, marginTop: 4 },
});
