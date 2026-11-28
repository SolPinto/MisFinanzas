import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import AppLayout from '../components/AppLayout';
import AddTabButton from '../components/AddTabButton';
import HomeScreen from '../screens/HomeScreen';
import AddMovementScreen from '../screens/AddMovementScreen';
import MovementsScreen from '../screens/MovementsScreen';
import MovementDetailScreen from '../screens/MovementDetailScreen';
import RatesScreen from '../screens/RatesScreen';
import RateDetailScreen from '../screens/RateDetailScreen';
import StatsScreen from '../screens/StatsScreen';
import { COLORS } from '../constants/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Envuelve una pantalla con AppLayout (fondo con degradado)
function withAppLayout(Component) {
  return function Wrapper(props) {
    return (
      <AppLayout>
        <Component {...props} />
      </AppLayout>
    );
  };
}

const HomeWithLayout = withAppLayout(HomeScreen);
const AddMovementWithLayout = withAppLayout(AddMovementScreen);
const MovementsWithLayout = withAppLayout(MovementsScreen);
const MovementDetailWithLayout = withAppLayout(MovementDetailScreen);
const RatesWithLayout = withAppLayout(RatesScreen);
const RateDetailWithLayout = withAppLayout(RateDetailScreen);
const StatsWithLayout = withAppLayout(StatsScreen);

const TAB_ICONS = {
  Inicio: ['home', 'home-outline'],
  Agregar: ['add-circle', 'add-circle-outline'],
  Movimientos: ['wallet', 'wallet-outline'],
  Cotizaciones: ['cash', 'cash-outline'],
  Estadísticas: ['bar-chart', 'bar-chart-outline'],
};

// Encabezado de los Stacks con el color principal de la app
const stackScreenOptions = {
  headerStyle: { backgroundColor: COLORS.primary },
  headerTintColor: COLORS.onHeader,
  headerTitleStyle: { fontWeight: 'bold' },
  headerShadowVisible: false,
};

// Pestaña Movimientos: lista → detalle
function MovementsStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name='Movements' component={MovementsWithLayout} options={{ title: 'Movimientos' }} />
      <Stack.Screen name='MovementDetail' component={MovementDetailWithLayout} options={{ title: 'Detalle' }} />
    </Stack.Navigator>
  );
}

// Pestaña Cotizaciones: lista → conversor
function RatesStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name='Rates' component={RatesWithLayout} options={{ title: 'Cotizaciones' }} />
      <Stack.Screen
        name='RateDetail'
        component={RateDetailWithLayout}
        options={({ route }) => ({ title: route.params.rate.code })}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.highlight,
        tabBarInactiveTintColor: COLORS.onHeader,
        tabBarStyle: { backgroundColor: COLORS.primary, borderTopWidth: 0 },
        tabBarLabelStyle: { fontSize: 11 },
        tabBarIcon: ({ focused, color, size }) => {
          const [active, inactive] = TAB_ICONS[route.name] || ['ellipse', 'ellipse-outline'];
          return <Ionicons name={focused ? active : inactive} size={size || 24} color={color} />;
        },
      })}
    >
      <Tab.Screen name='Inicio' component={HomeWithLayout} />
      <Tab.Screen name='Movimientos' component={MovementsStack} />
      <Tab.Screen
        name='Agregar'
        component={AddMovementWithLayout}
        options={{ tabBarButton: (props) => <AddTabButton onPress={props.onPress} /> }}
      />
      <Tab.Screen name='Cotizaciones' component={RatesStack} options={{ tabBarLabel: 'Divisas' }} />
      <Tab.Screen name='Estadísticas' component={StatsWithLayout} />
    </Tab.Navigator>
  );
}
