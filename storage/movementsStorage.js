import AsyncStorage from '@react-native-async-storage/async-storage';

// Clave única donde se guarda la lista de movimientos
const KEY = '@misfinanzas/movimientos';

// Lee los movimientos guardados; devuelve [] si todavía no hay nada
export async function loadMovements() {
  const json = await AsyncStorage.getItem(KEY);
  return json !== null ? JSON.parse(json) : [];
}

// Guarda la lista completa de movimientos (AsyncStorage solo guarda texto)
export async function saveMovements(movements) {
  await AsyncStorage.setItem(KEY, JSON.stringify(movements));
}
