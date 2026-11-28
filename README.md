# Mis Finanzas

Aplicación móvil para controlar gastos e ingresos personales en guaraníes, hecha con React Native y Expo. Proyecto integrador del curso **Desarrollo de Aplicaciones Móviles con React Native** (FPUNA).

## Funcionalidades
- Registro de gastos e ingresos con descripción, monto, categoría y fecha, con validación del formulario.
- Foto del comprobante con la cámara (`expo-camera`). El permiso se pide recién al tocar "Adjuntar comprobante".
- Balance, total de ingresos y total de gastos en la pantalla de inicio.
- Lista de movimientos y detalle de cada uno, con la foto del comprobante y la opción de eliminarlo.
- Estadísticas de gastos por categoría.
- Cotizaciones del día (USD, BRL, ARS, EUR y otras monedas) en guaraníes, consumidas desde una API REST, con estados de carga y error, botón Reintentar y un conversor de monedas.
- Persistencia local con AsyncStorage: los movimientos se conservan al cerrar la app.

## Tecnologías
React Native · Expo · JavaScript · React Navigation (Bottom Tabs + Native Stack) · expo-camera · AsyncStorage · expo-linear-gradient · [ExchangeRate-API](https://www.exchangerate-api.com) (tasas de cambio)

## Instalación y ejecución
```bash
git clone https://github.com/SolPinto/MisFinanzas.git
cd MisFinanzas
npm install
npx expo start
```
Escaneá el código QR con Expo Go, o presioná `a` para abrir la app en el emulador de Android.

## Estructura del proyecto
```
MisFinanzas/
├── App.js                 # Punto de entrada: Provider + NavigationContainer
├── navigation/            # Tabs y Stacks (AppNavigator.js)
├── screens/               # Una pantalla por archivo
├── components/            # Piezas reutilizables (MovementItem, ChipSelector, CameraCapture...)
├── context/               # Estado compartido de los movimientos (ExpenseContext.js)
├── storage/               # Lectura y escritura con AsyncStorage
├── services/              # Comunicación con la API de cotizaciones
├── constants/             # Colores, categorías y configuración de la API
├── utils/                 # Formato de montos y cálculos de totales
└── assets/                # Íconos e imágenes
```

## Autora
Evelin Soledad Pinto — Facultad Politécnica, Universidad Nacional de Asunción.
