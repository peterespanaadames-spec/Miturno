---
title: Mi Turno · Overview
type: doc
tags: [mi-turno, overview, stack]
updated: 2026-12-11
source: observed-in-session
---

# Mi Turno

Aplicación web para gestionar filas y turnos: un visitante toma un ticket (con QR), un operador lo llama y lo atiende, y una pantalla de sala de espera muestra el estado.

> **Base de la evidencia.** Estas notas se escribieron leyendo `package.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx` y `server.ts` el 2026-12-11. El proyecto se trasladó a `C:\Users\usuario\Desktop\dev\Mi turno` y el código está disponible ahí; las notas siguen pendientes de re-verificación contra esa copia. Detalle en [gaps](gaps.md).

## Stack

| Capa | Tecnología |
| --- | --- |
| UI | React 19.0.1 + React DOM 19.0.1 |
| Routing | react-router-dom 7.18.7 (SPA, `BrowserRouter`) |
| Build | Vite 8.3.0 + `@vitejs/plugin-react` 6.1.1 |
| Estilos | Tailwind CSS 4.3.3 vía `@tailwindcss/vite` |
| Servidor | Express 4.21.2 sobre Node, ejecutado con `tsx` |
| Lenguaje | TypeScript 7.0.2 |
| Persistencia | Archivo JSON local (`data/mi-turno-db.json`) |
| Tiempo real | Server-Sent Events (`/api/events`) |
| UI extra | lucide-react, motion, canvas-confetti, qrcode.react |
| Cliente declarado | `@supabase/supabase-js` 2.120.0, `@google/genai` 2.4.0 |

## Scripts

| Script | Comando | Uso |
| --- | --- | --- |
| `dev` | `tsx server.ts` | Servidor Express con Vite en middleware |
| `start` | `node server.ts` | Arranque directo |
| `build` | `vite build` | Compila el cliente a `dist/` |
| `preview` | `vite preview` | Vista previa del build |
| `clean` | `rm -rf dist server.js` | Limpieza |
| `lint` | `tsc --noEmit` | Chequeo de tipos |

El servidor escucha en `PORT` o en el puerto 3000 por defecto.

## Estructura observada

```
mi-turno/
├─ index.html                 # documento raíz, fuentes y metadatos
├─ server.ts                  # servidor Express + API + SSE
├─ vite.config.ts             # plugins react/tailwind, alias @, HMR
├─ package.json
├─ vercel.json
├─ metadata.json
├─ .env.example
├─ public/
├─ supabase/
└─ src/
   ├─ main.tsx                # createRoot(...).render(<App />)
   ├─ App.tsx                 # rutas de la SPA
   ├─ index.css
   ├─ types/queue.ts
   ├─ components/Navbar.tsx
   ├─ lib/                    # store.ts, supabase.ts, sound.ts
   └─ pages/                  # 5 páginas
```

Detalles en [frontend](frontend.md) y [servidor](server.md).
