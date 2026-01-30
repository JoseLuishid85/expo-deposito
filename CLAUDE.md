# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Aplicación móvil de control de inventario para depósito y sucursales. Permite gestionar entradas/salidas de productos y generar reportes. Desarrollada con Expo/React Native para iOS, Android y web.

## Development Commands

```bash
npm start          # Inicia servidor de desarrollo Expo
npm run android    # Ejecuta en emulador Android
npm run ios        # Ejecuta en simulador iOS
npm run web        # Ejecuta en navegador web
```

## Tech Stack

- **Framework:** Expo SDK 54
- **UI:** React Native 0.81.5
- **React:** 19.1.0
- **Navegación:** React Navigation (Stack + Bottom Tabs)
- **Iconos:** @expo/vector-icons (Ionicons)

## Project Structure

```
src/
├── screens/           # Pantallas de la aplicación
│   ├── LoginScreen.jsx
│   ├── DashboardScreen.jsx
│   ├── InventoryScreen.jsx
│   ├── ProductEntryScreen.jsx
│   ├── ProductOutputScreen.jsx
│   └── ReportsScreen.jsx
├── navigation/        # Configuración de navegación
│   └── AppNavigator.jsx
├── components/        # Componentes reutilizables
└── theme/
    └── colors.js      # Paleta de colores (morado principal)
```

## Architecture

- **AppNavigator**: Stack Navigator (Login → Main) + Bottom Tab Navigator para las 4 secciones principales
- **Tema**: Color principal morado (#6B21A8) definido en `src/theme/colors.js`
- **Pantallas**: Todas usan archivos .jsx con StyleSheet de React Native

## Flujo de Navegación

1. LoginScreen → (sin autenticación real por ahora)
2. MainTabs (5 pestañas):
   - Inicio: Panel principal con estadísticas y salidas recientes (expandibles)
   - Inventario: Stock por sucursal con selector, productos bajo mínimo en rojo
   - Entradas: Formulario para registrar ingreso de productos
   - Salidas: Formulario para despacho hacia sucursales (estilo factura)
   - Reportes: Generación de informes con filtros
