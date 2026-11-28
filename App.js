// App.js — punto de entrada de Mis Finanzas
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { ExpenseProvider } from './context/ExpenseContext';
import { ProductsProvider } from './context/ProductsContext';
import AppNavigator from './navigation/AppNavigator';
import { navigationTheme } from './constants/theme';

export default function App() {
  return (
    // Los Providers envuelven toda la app para que todas las pantallas compartan los datos
    <ExpenseProvider>
      <ProductsProvider>
        <NavigationContainer theme={navigationTheme}>
          <AppNavigator />
          {/* Íconos de la barra de estado en blanco, sobre el encabezado oscuro */}
          <StatusBar style='light' />
        </NavigationContainer>
      </ProductsProvider>
    </ExpenseProvider>
  );
}
