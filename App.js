// App.js — punto de entrada de Mis Finanzas
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { ExpenseProvider } from './context/ExpenseContext';
import AppNavigator from './navigation/AppNavigator';
import { navigationTheme } from './constants/theme';

export default function App() {
  return (
    // El Provider envuelve toda la app para que todas las pantallas compartan los movimientos
    <ExpenseProvider>
      <NavigationContainer theme={navigationTheme}>
        <AppNavigator />
        {/* Íconos de la barra de estado en blanco, sobre el encabezado oscuro */}
        <StatusBar style='light' />
      </NavigationContainer>
    </ExpenseProvider>
  );
}
