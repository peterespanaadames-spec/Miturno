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
- **Escritura REST:** un `PATCH` sobre `queues` devuelve **200 con `[]`**: RLS descarta la escritura. La app no tiene autenticación y las políticas de `supabase/schema.sql` exigen staff autenticado.
- Consecuencia: horarios, días de atención y servicios no se guardan; el polling de 2,5 s devuelve los valores anteriores y parece que "no deja guardar".
- El servidor Express de Render sigue activo con su propia base JSON (`/api/state`, cola `queue-1`), **separada** de Supabase (cola `2222…`). Hay que decidir una única fuente de verdad; la app ya usa Supabase.

## Pendiente

- Elegir entre abrir escritura RLS (rápido, menos seguro) o agregar login de staff con Supabase Auth (seguro).
- Retirar o alinear la base JSON del servidor Express.
