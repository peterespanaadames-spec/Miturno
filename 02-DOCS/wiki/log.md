---
title: Wiki log
type: log
updated: 2026-12-11
---

# Log

- 2026-12-11: Se instaló el harness rsc 4.2.4 (plan `dfcc5ae2…`) en la carpeta recreada `mi-turno`.
- 2026-12-11: Se documentó el proyecto a partir de lo observado en la sesión; ver [gaps](project/gaps.md).
- 2026-12-11: El harness y la documentación se trasladaron de `Downloads\mi-turno` a `Desktop\dev\Mi turno` (donde ya estaba el código) y se eliminó la carpeta anterior.
- 2026-12-11: Se verificó el despliegue en vivo (Render + Supabase): RLS descarta las escrituras porque la app no está autenticada. Detalle en [deployment](project/deployment.md).
- 2026-12-11: RLS quedó abierto para la app y se verificaron escrituras (`PATCH`/`upsert` → 200 con fila). Se corrigieron ids UUID inválidos y errores silenciosos en `src/lib/store.ts` (tsc y build OK).
- 2026-12-11: Se agregó login de staff con Supabase Auth (`LoginPage`, `StaffGate`, botón Salir) y `supabase/staff-auth.sql` para volver a políticas RLS estrictas. Probado en local: login, error de credenciales y página pública del visitante. Pendiente replegar.
