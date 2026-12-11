---
title: Mi Turno · Frontend
type: doc
tags: [mi-turno, frontend, react, routing]
updated: 2026-12-11
source: observed-in-session
---

# Frontend

SPA de React 19 montada sobre `#root` desde `src/main.tsx`, que importa `src/index.css` y renderiza `<App />`.

## Documento raíz (`index.html`)

- `lang="es"`, viewport, título y descripción: "Mi Turno — Gestión de Filas y Turnos por QR".
- Metadatos Open Graph y `twitter:card`.
- Fuentes de Google: DM Sans, JetBrains Mono y Plus Jakarta Sans.

## Rutas (`src/App.tsx`)

`App` llama a `QueueStore.initRealtimeSync()` al montar y envuelve todo en `BrowserRouter`.

| Ruta | Página |
| --- | --- |
| `/` | Redirige a `/w/mi-espacio` |
| `/w/:workspaceSlug` | `WorkspaceDashboard` |
| `/w/:workspaceSlug/queues/:queueId/settings` | `QueueSettingsPage` |
| `/w/:workspaceSlug/queues/:queueId/desk` | `OperatorConsole` |
| `/w/:workspaceSlug/queues/:queueId/display` | `WaitingRoomDisplay` |
| `/q/:queueId` | `VisitorTicketPage` |
| `*` | Redirige a `/w/mi-espacio` |

## Archivos

| Ruta | Rol observado |
| --- | --- |
| `src/lib/store.ts` | Exporta `QueueStore`, incluido `initRealtimeSync()` |
| `src/lib/supabase.ts` | Cliente Supabase (uso concreto no verificado) |
| `src/lib/sound.ts` | Sonidos/avisos |
| `src/types/queue.ts` | Tipos compartidos del dominio |
| `src/components/Navbar.tsx` | Navegación |
| `src/pages/*` | Las 5 páginas de la tabla de rutas |

## Configuración de Vite (`vite.config.ts`)

- Plugins: `react()` y `tailwindcss()`, más un plugin propio que copia `src/assets` a `dist/src/assets` en el build.
- Alias `@` apuntando a la raíz del proyecto.
- HMR y file watching se desactivan cuando `DISABLE_HMR=true` (pensado para entornos de AI Studio).
