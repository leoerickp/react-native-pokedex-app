# 📱 Pokédex App (React Native & Expo)

¡Bienvenido al proyecto **Pokédex**! 👋 

Esta es una aplicación móvil desarrollada con **React Native** y **Expo** que permite explorar, buscar y visualizar información detallada sobre distintos Pokémon.

## 🚀 Características Principales

- **Listado de Pokémon:** Visualiza una lista infinita de Pokémon con su respectiva información básica.
- **Búsqueda:** Encuentra fácilmente a tus Pokémon favoritos por nombre o ID.
- **Detalles del Pokémon:** Accede a información completa incluyendo tipos, estadísticas, sprites y colores personalizados basados en la imagen del Pokémon.
- **Arquitectura Limpia:** El proyecto está estructurado utilizando principios de Clean Architecture (Domain, Infrastructure, Presentation, Actions).

## 🛠️ Tecnologías y Librerías Utilizadas

El proyecto utiliza un stack moderno para el ecosistema de React Native:

- **[Expo](https://expo.dev/)**: Framework para desarrollo rápido en React Native.
- **[Expo Router](https://docs.expo.dev/router/introduction/)**: Enrutamiento basado en sistema de archivos.
- **[React Navigation](https://reactnavigation.org/)**: Manejo de navegación por tabs y stacks.
- **[TanStack Query (React Query)](https://tanstack.com/query/latest)**: Manejo del estado del servidor, caché y peticiones asíncronas.
- **[Axios](https://axios-http.com/)**: Cliente HTTP para consumir las APIs (por ejemplo la PokéAPI).
- **[React Native Paper](https://callstack.github.io/react-native-paper/)**: Biblioteca de componentes UI basados en Material Design.
- **TypeScript**: Tipado estático para mayor seguridad y mantenibilidad del código.

## 📂 Estructura del Proyecto

El código fuente principal se encuentra dentro de la carpeta `src/`, organizado de la siguiente manera:

```
src/
 ├── actions/         # Casos de uso e interacciones con la API (ej. get-pokemons)
 ├── config/          # Configuraciones globales (tema, clientes HTTP)
 ├── domain/          # Entidades centrales de la aplicación, tipos e interfaces
 ├── infrastructure/  # Implementaciones para interactuar con servicios externos / DTOs
 └── presentation/    # Componentes de UI, hooks personalizados y pantallas
```
Los puntos de entrada de la aplicación se gestionan a través del directorio root `app/` utilizando Expo Router.

## ⚙️ Requisitos Previos

Asegúrate de tener instalado:
- [Node.js](https://nodejs.org/) (versión LTS recomendada)
- [Git](https://git-scm.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

## 🏃‍♂️ Cómo ejecutar el proyecto

1. **Clona el repositorio** o descarga el código fuente.
2. **Instala las dependencias**:

   ```bash
   npm install
   ```

3. **Inicia la aplicación**:

   ```bash
   npx expo start
   ```

Una vez que el servidor de desarrollo esté en marcha, puedes abrir la aplicación de las siguientes maneras:
- **Expo Go App**: Escanea el código QR desde la app de Expo Go en tu dispositivo móvil (Android/iOS).
- **Emulador**: Presiona `a` para abrir en un emulador de Android o `i` para un simulador de iOS (requiere configuración previa).

---

Desarrollado con ❤️ utilizando React Native + Expo.
