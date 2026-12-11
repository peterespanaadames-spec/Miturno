-- ============================================================================
-- MI TURNO - CIERRE DE ESCRITURA PÚBLICA Y ACCESO DE STAFF
-- Ejecutar en el SQL Editor de Supabase DESPUÉS de crear el usuario de staff.
--
-- La app ya tiene pantalla de login (src/pages/LoginPage.tsx):
--   - /q/:queueId        visitante, sin login
--   - .../display        pantalla TV, sin login
--   - el resto (/w/...)  requiere sesión de staff
-- ============================================================================

-- 1. Elimina las políticas abiertas de la corrección rápida (si se aplicaron).
drop policy if exists "App gestiona colas" on public.queues;
drop policy if exists "App gestiona workspaces" on public.workspaces;
drop policy if exists "App actualiza visitas" on public.queue_visits;
drop policy if exists "App lee auditoría" on public.audit_logs;

-- 2. Restaura las políticas de staff (las originales de supabase/schema.sql).
drop policy if exists "Staff gestiona colas del workspace" on public.queues;
create policy "Staff gestiona colas del workspace"
  on public.queues for all
  using (public.is_workspace_staff(workspace_id))
  with check (public.is_workspace_staff(workspace_id));

drop policy if exists "Gestión de workspace por staff" on public.workspaces;
create policy "Gestión de workspace por staff"
  on public.workspaces for all
  using (auth.uid() = owner_id or public.is_workspace_staff(id))
  with check (auth.uid() = owner_id);

drop policy if exists "Visitantes pueden cancelar su ticket en espera" on public.queue_visits;
create policy "Visitantes pueden cancelar su ticket en espera"
  on public.queue_visits for update
  using (true)
  with check (
    public.is_workspace_staff((select q.workspace_id from public.queues q where q.id = queue_id))
    or status = 'cancelled'
  );

drop policy if exists "Staff lee auditoría de su workspace" on public.audit_logs;
create policy "Staff lee auditoría de su workspace"
  on public.audit_logs for select
  using (public.is_workspace_staff(workspace_id));

-- 3. Asigna el espacio al usuario de staff.
--    Primero crea el usuario en: Supabase > Authentication > Users > Add user.
--    Luego reemplaza el correo y ejecuta este bloque:
--
-- update public.workspaces w
-- set owner_id = (select id from auth.users where email = 'TU-CORREO@AQUI')
-- where w.slug = 'mi-espacio';
