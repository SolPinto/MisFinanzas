import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadProducts, saveProducts } from '../storage/productsStorage';

const ProductsContext = createContext();

// Estado compartido de inversiones, ahorros programados y préstamos (mismo patrón que ExpenseContext)
export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        setProducts(await loadProducts());
      } catch (e) {
        setStorageError('No se pudieron leer tus productos guardados.');
      } finally {
        setLoaded(true);
      }
    }
    load();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    saveProducts(products).catch(() =>
      setStorageError('No se pudieron guardar los cambios en el dispositivo.'),
    );
  }, [products, loaded]);

  const addProduct = (product) => {
    setProducts((prev) => [...prev, { ...product, id: Date.now().toString() }]);
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ProductsContext.Provider value={{ products, addProduct, deleteProduct, storageError }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsContext);
}
