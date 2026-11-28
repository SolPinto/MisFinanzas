import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadMovements, saveMovements } from '../storage/movementsStorage';

const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState('');

  // Al abrir la app: leer los movimientos guardados
  useEffect(() => {
    async function load() {
      try {
        setExpenses(await loadMovements());
      } catch (e) {
        setStorageError('No se pudieron leer los movimientos guardados.');
      } finally {
        setLoaded(true);
      }
    }
    load();
  }, []);

  // Cada vez que cambia la lista, se guarda.
  // Se espera a "loaded" para no sobrescribir lo guardado con la lista vacía inicial.
  useEffect(() => {
    if (!loaded) return;
    saveMovements(expenses).catch(() =>
      setStorageError('No se pudieron guardar los cambios en el dispositivo.')
    );
  }, [expenses, loaded]);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, { ...expense, id: Date.now().toString() }]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  return (
    <ExpenseContext.Provider
      value={{ expenses, addExpense, deleteExpense, loaded, storageError }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  return useContext(ExpenseContext);
}
