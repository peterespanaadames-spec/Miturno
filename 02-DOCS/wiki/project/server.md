---
title: Mi Turno · Servidor
type: doc
tags: [mi-turno, server, express, api, sse]
updated: 2026-12-11
source: observed-in-session
---

# Servidor (`server.ts`)

Un único proceso Express. En desarrollo monta Vite en modo middleware (`appType: 'spa'`); en producción sirve `dist/` y devuelve `index.html` para cualquier ruta.

## Estado y persistencia

- El estado vive en memoria en `db: DatabaseState`.
- Se persiste en `data/mi-turno-db.json` (`DATA_DIR` junto a `server.ts`).
- `loadState()` lee el archivo y aplica migraciones idempotentes sobre la cola demo `queue-1` (formulario simplificado, tema y catálogo de servicios).
- `saveState()` incrementa `db.version`, escribe el JSON y emite por SSE a todos los clientes conectados.
- Si no hay archivo, se usa `createSeedState()`: espacio `mi-espacio`, cola "Impresiones", 2 visitas y 2 entradas de auditoría.

## Tiempo real

- `GET /api/events` abre un stream SSE (`text/event-stream`), sin caché, con heartbeat cada 15 s.
- Cada escritura envía `{"type":"sync","version":N}`; el cliente (`QueueStore.initRealtimeSync()`) reacciona a eso.

## Endpoints

| Método | Ruta | Función |
| --- | --- | --- |
| GET | `/api/health` | `{ ok: true, version }` |
| GET | `/api/state` | Estado completo |
| GET | `/api/events` | Stream SSE |
| PUT | `/api/workspaces/:id` | Crea/actualiza un workspace |
| POST | `/api/queues` | Crea cola (`workspace_id`, `name`) |
| PUT | `/api/queues/:id` | Crea/reemplaza cola completa |
| DELETE | `/api/queues/:id` | Elimina cola |
| POST | `/api/queues/:queueId/join` | Un visitante toma ticket (acepta id o slug) |
| PATCH | `/api/visits/:visitId/status` | Cambia estado de una visita |
| PATCH | `/api/visits/:visitId/transfer` | Transfiere a otro mostrador |
| POST | `/api/demo/reset` | Vuelve al estado semilla |

Casi todas las escrituras responden con el estado completo (`db`) o `{ queue, state }` / `{ visit, state }`, y agregan una entrada de auditoría (`addAudit`, máximo 150 registros).

## Reglas de negocio observadas

- **Ticket:** `${prefijo}${número}` con número = visitas de la cola + 1, rellenado a 3 dígitos.
- **Orden de espera:** prioridad (`vip` > `high` > `normal`) y luego antigüedad (`joined_at`).
- **Posiciones:** se recalculan tras unirse, llamar, atender, saltear o cancelar.
- **Auto-asignación de mostrador:** según `auto_assign_strategy` (`round_robin`, `least_busy`, `default_first`) y los servicios asignados a cada punto.
- **Estados de visita:** `waiting`, `called`, `serving`, `completed`, `skipped`, `cancelled`.

## Modelo de datos (interfaces en `server.ts`)

`Workspace`, `QueueService`, `ServicePoint`, `OperatorProfile`, `QueueSettings`, `Queue`, `QueueVisit`, `AuditLog`, `DatabaseState` (`version`, `workspaces`, `queues`, `visits`, `auditLogs`).

`QueueSettings` concentra la configuración: datos pedidos al visitante, horarios, voz/sonido, mostradores, operadores, auto-asignación y opciones de pantalla.

## Riesgos observados

- `DELETE /api/queues/:id` no elimina las visitas de esa cola: quedan huérfanas.
- La numeración de tickets usa el total de visitas de la cola; si se borran visitas, pueden repetirse códigos.
- El almacenamiento es un JSON único sin bloqueo: no está pensado para múltiples procesos.
