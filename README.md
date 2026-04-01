# 🕵️ El Impostor - Social Game

Juego multijugador online inspirado en "El Impostor", desarrollado con Astro, Supabase y TypeScript.

## 🚀 Tecnologías

- **Frontend:** Astro
- **Backend:** Supabase (PostgreSQL + Realtime)
- **Estado:** Nanostores
- **Estilos:** Vanilla CSS (Glassmorphism)

## 📋 Requisitos Previos

1.  **Cuenta en Supabase:** Crea un nuevo proyecto.
2.  **Configuración de la Base de Datos:**
    -   Copia el contenido de `supabase-setup.sql`.
    -   Pégalo en el **SQL Editor** de tu dashboard de Supabase y ejecútalo.
    -   Esto creará las tablas necesarias y los personajes iniciales.
3.  **Variables de Entorno:**
    -   Copia `.env.template` a un nuevo archivo `.env`.
    -   Rellena `PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_ANON_KEY` con los valores de **Project Settings > API** en Supabase.

## 🛠️ Instalación y Ejecución

1.  Instala las dependencias:
    ```bash
    npm install
    ```
2.  Inicia el servidor de desarrollo:
    ```bash
    npm run dev
    ```
3.  Abre `http://localhost:4321` en tu navegador.

## 🎮 Mecánica del Juego (Modo Un Solo Móvil)

1.  **Añadir Jugadores:** El anfitrión introduce el nombre de todos los participantes en un mismo dispositivo. Se necesitan al menos 3 jugadores.
2.  **Preparación:** La aplicación asigna roles (impostor y normales) y un personaje secreto de forma oculta.
3.  **Reparto de Pistas (Pasar el móvil):**
    -   La pantalla indica a quién le toca.
    -   Ese jugador coge el móvil, pulsa "Ver pista", la memoriza y pulsa "Ya lo he visto".
    -   Pasa el móvil al siguiente jugador que indique la pantalla.
4.  **Debate:** Una vez todos conocen su pista (o que son el impostor), se inicia un tiempo de debate verbal.
5.  **Votación (Pasar el móvil):**
    -   Se vuelve a pasar el móvil de uno en uno para que cada jugador vote en secreto a quién cree que es el impostor.
6.  **Revelación:** Finalmente, se muestran los resultados totales de los votos, quién era realmente el impostor y cuál era el personaje secreto.

## 🏗️ Estructura del Proyecto

- `src/layouts/`: Plantilla base.
- `src/pages/`: Rutas de la aplicación (Home, Lobby, Juego, Votación).
- `src/lib/`: Lógica de Supabase y gestión de estado.
- `src/styles/`: Sistema de diseño y estilos globales.

## 🔐 Seguridad

El sistema está diseñado para que la información del impostor se valide a nivel de base de datos y no se exponga información sensible innecesariamente en el frontend.
