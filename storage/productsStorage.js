import AsyncStorage from '@react-native-async-storage/async-storage';

// Clave donde se guardan inversiones, ahorros programados y préstamos
const KEY = '@misfinanzas/productos';

export async function loadProducts() {
  const json = await AsyncStorage.getItem(KEY);
  return json !== null ? JSON.parse(json) : [];
}

export async function saveProducts(products) {
  await AsyncStorage.setItem(KEY, JSON.stringify(products));
}
