// App.js — punto de entrada de Mis Finanzas
import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { ExpenseProvider } from './context/ExpenseContext';
import AppNavigator from './navigation/AppNavigator';

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    text: 'rgba(80, 3, 136, 1)',
    primary: '#C0C0C0',
    background: '#1ABC9C',
  },
};

export default function App() {
  return (
    // El Provider envuelve toda la app para que todas las pantallas compartan los movimientos
    <ExpenseProvider>
      <NavigationContainer theme={MyTheme}>
        <AppNavigator />
      </NavigationContainer>
    </ExpenseProvider>
  );
}
