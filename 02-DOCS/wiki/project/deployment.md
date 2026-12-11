---
title: Mi Turno · Despliegue verificado
type: doc
tags: [mi-turno, deployment, render, supabase]
updated: 2026-12-11
---

# Despliegue (verificado en vivo el 2026-12-11)

| Pieza | Dato verificado |
| --- | --- |
| URL activa | `https://miturno-xx17.onrender.com/w/mi-espacio` |
| Hosting | Render |
| Base de datos del cliente | Supabase (`https://idikibhxsdkgvxqhkzse.supabase.co`) |
| Clave | Clave publishable incluida en el bundle público (no se copia aquí) |

## Hallazgos

- La app web lee y escribe directamente en Supabase con `@supabase/supabase-js`; el build incluye `VITE_SUPABASE_URL` y la clave pública.
- **Lectura REST:** funciona (`GET /rest/v1/queues` → 200).
- **Escritura REST (verificada el 2026-12-11):** `PATCH` y `upsert` sobre `queues` devuelven 200 con la fila actualizada. Las políticas RLS ya permiten la escritura de la app (antes devolvían `[]` y descartaban los cambios en silencio).
- Riesgo asumido: al no haber login, cualquier cliente con la clave pública puede escribir. La alternativa segura es Supabase Auth para staff.
- El servidor Express de Render sigue activo con su propia base JSON (`/api/state`, cola `queue-1`), **separada** de Supabase (cola `2222…`). Conviene una única fuente de verdad; la app ya usa Supabase.

## Pendiente

- Replegar el frontend con las correcciones de ids UUID y errores visibles (`src/lib/store.ts`).
- Decidir si se agrega login de staff (Supabase Auth) para cerrar la escritura pública.
- Retirar o alinear la base JSON del servidor Express.
