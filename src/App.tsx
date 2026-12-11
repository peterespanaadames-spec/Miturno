/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';
import { QueueStore } from './lib/store';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { LoginPage } from './pages/LoginPage';
import { WorkspaceDashboard } from './pages/WorkspaceDashboard';
import { QueueSettingsPage } from './pages/QueueSettingsPage';
import { OperatorConsole } from './pages/OperatorConsole';
import { WaitingRoomDisplay } from './pages/WaitingRoomDisplay';
import { VisitorTicketPage } from './pages/VisitorTicketPage';

/**
 * Protege las rutas de staff con Supabase Auth.
 * Sin Supabase configurado (modo servidor Express) no hay login y todo pasa.
 */
function StaffGate({ session }: { session: Session | null | undefined }) {
  if (!isSupabaseConfigured || !supabase) return <Outlet />;
  if (session === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-neutral-500">
        Cargando…
      </div>
    );
  }
  if (!session) return <LoginPage />;
  return <Outlet />;
}

export default function App() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    QueueStore.initRealtimeSync();
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setSession(null);
      return;
    }
    void supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Públicas: visitante y pantalla de sala de espera */}
        <Route path="/q/:queueId" element={<VisitorTicketPage />} />
        <Route path="/w/:workspaceSlug/queues/:queueId/display" element={<WaitingRoomDisplay />} />

        {/* Staff: requieren sesión cuando Supabase está configurado */}
        <Route element={<StaffGate session={session} />}>
          <Route path="/" element={<Navigate to="/w/mi-espacio" replace />} />
          <Route path="/w/:workspaceSlug" element={<WorkspaceDashboard />} />
          <Route path="/w/:workspaceSlug/queues/:queueId/settings" element={<QueueSettingsPage />} />
          <Route path="/w/:workspaceSlug/queues/:queueId/desk" element={<OperatorConsole />} />
          <Route path="*" element={<Navigate to="/w/mi-espacio" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
