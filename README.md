# Mis Finanzas

Aplicación móvil para controlar gastos e ingresos personales en guaraníes, hecha con React Native y Expo. Proyecto integrador del curso **Desarrollo de Aplicaciones Móviles con React Native** (FPUNA).

## Funcionalidades
- Registro de gastos e ingresos con descripción, monto, categoría y fecha, con validación del formulario.
- Foto del comprobante con la cámara (`expo-camera`). El permiso se pide recién al tocar "Adjuntar comprobante".
- Balance, total de ingresos y total de gastos en la pantalla de inicio.
- Lista de movimientos y detalle de cada uno, con la foto del comprobante y la opción de eliminarlo.
- Estadísticas de gastos por categoría.
- Cotizaciones: compra y venta del dólar en bancos y casas de cambio de Paraguay, y cotización referencial de otras monedas (real, peso argentino, euro…). Usa dos APIs REST en paralelo, con estados de carga y error, botón Reintentar y un conversor.
- Inversiones (CDA, bonos, fondos…), ahorro programado y préstamos, con el interés estimado de cada inversión.
- Patrimonio neto en la pantalla de inicio: balance + inversiones y ahorros − préstamos.
- Persistencia local con AsyncStorage: movimientos y productos se conservan al cerrar la app.

## Tecnologías
React Native · Expo · JavaScript · React Navigation (Bottom Tabs + Native Stack) · expo-camera · AsyncStorage · expo-linear-gradient · [DolarPy](https://github.com/melizeche/dolarPy) (dólar) · [ExchangeRate-API](https://www.exchangerate-api.com) (otras monedas)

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
├── context/               # Estado compartido: movimientos y productos financieros
├── storage/               # Lectura y escritura con AsyncStorage
├── services/              # Comunicación con las APIs de cotizaciones
├── constants/             # Colores, categorías, tipos de producto y URLs de las APIs
├── utils/                 # Formato de montos y cálculos de totales
└── assets/                # Íconos e imágenes
```

## Autora
Evelin Soledad Pinto — Facultad Politécnica, Universidad Nacional de Asunción.
