import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { LogIn, QrCode } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!supabase) return <Navigate to="/w/mi-espacio" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error: authError } = await supabase!.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (authError) {
      setError(
        authError.message === 'Invalid login credentials'
          ? 'Correo o contraseña incorrectos.'
          : authError.message
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-neutral-200 shadow-sm p-8">
        <div className="flex items-center space-x-2.5 mb-8">
          <span className="w-10 h-10 bg-[#FFE600] rounded-xl flex items-center justify-center">
            <QrCode className="w-5 h-5 text-[#111111]" />
          </span>
          <span className="font-extrabold text-xl tracking-tight text-[#111111]">Mi Turno</span>
        </div>

        <h1 className="text-2xl font-black text-[#111111] mb-1">Acceso del personal</h1>
        <p className="text-sm text-neutral-500 mb-6">Inicia sesión para gestionar las colas.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Correo</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              className="w-full px-4 py-2.5 bg-[#F7F7F5] border border-neutral-200 rounded-xl text-sm focus:ring-2 focus:ring-[#FFE600] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Contraseña</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 bg-[#F7F7F5] border border-neutral-200 rounded-xl text-sm focus:ring-2 focus:ring-[#FFE600] focus:outline-none"
            />
          </div>

          {error && <p className="text-sm font-medium text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#FFE600] hover:bg-[#F2D800] disabled:opacity-60 text-[#111111] font-bold px-5 py-3 rounded-full text-sm transition"
          >
            <LogIn className="w-4 h-4" />
            {loading ? 'Entrando…' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
}
