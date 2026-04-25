/**
 * Login.jsx — Multi-tenant SaaS login with demo account switcher.
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { DEMO_USERS } from '../data/storeData';

const STORE_ICONS = {
  technology: 'devices',
  fashion:    'checkroom',
  food:       'restaurant',
};

// Group demo users by store for the quick-login panel
const DEMO_GROUPS = [
  {
    storeName: 'TechZone Store',
    color: '#6366f1',
    icon: 'devices',
    users: DEMO_USERS.filter((u) => u.storeId === 'store-001'),
  },
  {
    storeName: 'La Boutique',
    color: '#ec4899',
    icon: 'checkroom',
    users: DEMO_USERS.filter((u) => u.storeId === 'store-002'),
  },
  {
    storeName: 'Sabor & Co.',
    color: '#f59e0b',
    icon: 'restaurant',
    users: DEMO_USERS.filter((u) => u.storeId === 'store-003'),
  },
];

const ROLE_LABELS = { admin: 'Admin', employee: 'Empleado', cashier: 'Cajero' };

const Login = () => {
  const navigate = useNavigate();
  const { login } = useStore();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e, quickEmail, quickPassword) => {
    if (e) e.preventDefault();
    setError('');
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const result = login(quickEmail ?? email, quickPassword ?? password);
    setIsLoading(false);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
  };

  const handleQuickLogin = (user) => {
    handleLogin(null, user.email, user.password);
  };

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Left — Branding */}
      <div className="hidden lg:flex flex-col w-[45%] relative p-12 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900" />
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-auto">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <span className="material-symbols-outlined text-white" translate="no" style={{ fontVariationSettings: "'FILL' 1", fontSize: '20px' }}>storefront</span>
            </div>
            <div>
              <span className="text-white font-black text-xl tracking-tight" translate="no">INVENXA</span>
              <p className="text-indigo-400 text-[10px] font-bold tracking-widest uppercase" translate="no">SaaS Platform</p>
            </div>
          </div>

          <div className="my-12">
            <h1 className="text-5xl font-black text-white leading-[1.1] tracking-tighter mb-6">
              Tu tienda.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Tu plataforma.</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed max-w-sm">
              Gestiona múltiples tiendas desde un solo lugar. Inventario, ventas y reportes en tiempo real.
            </p>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2">
            {['Multi-tienda', 'Roles & Permisos', 'Reportes', 'Personalizable'].map((f) => (
              <span key={f} className="px-3 py-1.5 bg-white/10 backdrop-blur border border-white/10 rounded-full text-xs font-semibold text-white/80">{f}</span>
            ))}
          </div>

          {/* Demo accounts quick-select */}
          <div className="mt-8 bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4">
            <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-3">Cuentas demo — clic para entrar</p>
            <div className="space-y-3">
              {DEMO_GROUPS.map((group) => (
                <div key={group.storeName}>
                  <p className="text-[10px] font-bold text-white/30 mb-1.5 flex items-center gap-1">
                    <span className="material-symbols-outlined" translate="no" style={{ fontSize: '12px', color: group.color }}>{group.icon}</span>
                    {group.storeName}
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {group.users.map((u) => (
                      <button
                        key={u.id}
                        onClick={() => handleQuickLogin(u)}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                        title={`${u.email} / ${u.password}`}
                      >
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black text-white"
                          style={{ background: group.color }}
                        >{u.avatar}</div>
                        <span className="text-xs text-white/70 font-semibold">{ROLE_LABELS[u.role]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right — Login form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white dark:bg-slate-900">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-white" translate="no" style={{ fontVariationSettings: "'FILL' 1", fontSize: '18px' }}>storefront</span>
            </div>
            <span className="text-slate-900 dark:text-white font-black text-xl tracking-tight" translate="no">INVENXA</span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">Bienvenido de vuelta</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Inicia sesión para gestionar tu tienda.</p>
          </div>

          {error && (
            <div className="mb-5 flex items-center gap-2 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3">
              <span className="material-symbols-outlined text-red-500" translate="no" style={{ fontSize: '18px' }}>error</span>
              <p className="text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1.5">Correo Electrónico</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" translate="no" style={{ fontSize: '18px' }}>mail</span>
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                  placeholder="usuario@tienda.com" required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1.5">Contraseña</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" translate="no" style={{ fontSize: '18px' }}>lock</span>
                <input
                  type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                  placeholder="••••••••" required
                />
              </div>
            </div>

            <button
              type="submit" disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl py-3.5 flex items-center justify-center gap-2 transition-all border-none cursor-pointer shadow-lg shadow-indigo-600/30 disabled:opacity-70 mt-2"
            >
              {isLoading
                ? <><span className="material-symbols-outlined animate-spin" translate="no" style={{ fontSize: '18px' }}>autorenew</span> Verificando…</>
                : <><span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px' }}>login</span> Iniciar Sesión</>
              }
            </button>
          </form>

          {/* Mobile demo hint */}
          <div className="mt-6 lg:hidden">
            <p className="text-xs text-center text-slate-400 dark:text-slate-500">
              Demo: <span className="font-mono font-bold">admin@techzone.com</span> / <span className="font-mono font-bold">admin123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
