---
title: Mi Turno · Brechas y pendientes
type: doc
tags: [mi-turno, gaps, todo]
updated: 2026-12-11
---

# Brechas y pendientes

## Estado del código

El proyecto está en `C:\Users\usuario\Desktop\dev\Mi turno` (trasladado ahí el 2026-12-11 junto con el harness rsc). La documentación de `project/` se escribió con archivos leídos antes del traslado y **aún no se re-verificó** contra esta copia.

## No verificado

- Contenido de `src/lib/store.ts`, `src/lib/supabase.ts`, `src/lib/sound.ts` y `src/types/queue.ts`.
- Comportamiento y estado de las 5 páginas y de `Navbar.tsx`.
- Para qué se usan realmente `@supabase/supabase-js` y `@google/genai`: el servidor observado persiste en JSON local, y `supabase.ts` nunca se leyó.
- Contenido de `supabase/`, `public/`, `README.md`, `metadata.json`, `.env.example` y `vercel.json`.
- Variables de entorno requeridas.
- Si el proyecto compila y pasa `tsc --noEmit` con las versiones declaradas (React 19.0.1, TypeScript 7.0.2, Vite 8.3.0).

## Siguiente paso

1. Re-verificar esta documentación contra el código real en `C:\Users\usuario\Desktop\dev\Mi turno`.
2. Retomar la migración a React Server Components con `@vitejs/plugin-rsc`.
