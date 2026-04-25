/**
 * Settings.jsx — Store configuration: branding, theme, modules, user management.
 */
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { DEMO_USERS } from '../data/storeData';

const BUSINESS_TYPES = [
  { value: 'technology', label: 'Tecnología',   icon: 'devices' },
  { value: 'fashion',    label: 'Moda',          icon: 'checkroom' },
  { value: 'food',       label: 'Alimentación',  icon: 'restaurant' },
  { value: 'general',    label: 'General',       icon: 'storefront' },
];

const COLOR_PRESETS = [
  { name: 'Índigo',    primary: '#6366f1', accent: '#8b5cf6' },
  { name: 'Fucsia',    primary: '#ec4899', accent: '#f43f5e' },
  { name: 'Ámbar',     primary: '#f59e0b', accent: '#ef4444' },
  { name: 'Esmeralda', primary: '#10b981', accent: '#06b6d4' },
  { name: 'Azul',      primary: '#3b82f6', accent: '#6366f1' },
  { name: 'Violeta',   primary: '#8b5cf6', accent: '#ec4899' },
];

const ROLE_LABELS = { admin: 'Administrador', employee: 'Empleado', cashier: 'Cajero' };
const ROLE_COLORS = { admin: '#6366f1', employee: '#10b981', cashier: '#f59e0b' };

const Settings = () => {
  const { activeStore, updateStore, toggleModule, currentUser } = useStore();
  const [saved, setSaved] = useState(false);

  const storeUsers = DEMO_USERS.filter((u) => u.storeId === activeStore?.id);

  if (!activeStore) return null;

  const storePrimary = activeStore.primaryColor;

  const handleUpdate = (field) => (e) => {
    updateStore(activeStore.id, { [field]: e.target.value });
  };

  const handleColorPreset = (preset) => {
    updateStore(activeStore.id, { primaryColor: preset.primary, accentColor: preset.accent });
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const sectionClass = "bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden";
  const sectionHeaderClass = "px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3";
  const sectionBodyClass = "p-6";
  const inputClass = "w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 transition-all";

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Configuración de Tienda</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Personaliza y gestiona {activeStore.name}</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-bold border-none cursor-pointer hover:opacity-90 transition-all shadow-lg"
          style={{ background: `linear-gradient(135deg, ${storePrimary}, ${activeStore.accentColor})`, boxShadow: `0 4px 14px ${storePrimary}40` }}
        >
          {saved
            ? <><span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px' }}>check</span> Guardado</>
            : <><span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px' }}>save</span> Guardar Cambios</>
          }
        </button>
      </div>

      <div className="space-y-6">

        {/* ── Store Identity ─────────────────────────────── */}
        <div className={sectionClass}>
          <div className={sectionHeaderClass}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${storePrimary}18` }}>
              <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px', color: storePrimary }}>storefront</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Identidad de la Tienda</h3>
              <p className="text-xs text-slate-400">Nombre, tagline y tipo de negocio</p>
            </div>
          </div>
          <div className={`${sectionBodyClass} grid grid-cols-1 md:grid-cols-2 gap-4`}>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Nombre de la Tienda</label>
              <input
                className={inputClass}
                value={activeStore.name}
                onChange={handleUpdate('name')}
                placeholder="Mi Tienda"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Tagline / Slogan</label>
              <input
                className={inputClass}
                value={activeStore.tagline}
                onChange={handleUpdate('tagline')}
                placeholder="Tu slogan aquí..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">Tipo de Negocio</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {BUSINESS_TYPES.map((bt) => (
                  <button
                    key={bt.value}
                    onClick={() => updateStore(activeStore.id, { businessType: bt.value })}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all text-sm font-semibold ${
                      activeStore.businessType === bt.value
                        ? 'text-white border-transparent'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'
                    }`}
                    style={activeStore.businessType === bt.value ? { background: storePrimary } : {}}
                  >
                    <span className="material-symbols-outlined" translate="no" style={{ fontSize: '24px' }}>{bt.icon}</span>
                    {bt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Visual Theme ──────────────────────────────── */}
        <div className={sectionClass}>
          <div className={sectionHeaderClass}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${storePrimary}18` }}>
              <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px', color: storePrimary }}>palette</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Tema Visual</h3>
              <p className="text-xs text-slate-400">Colores, apariencia general</p>
            </div>
          </div>
          <div className={sectionBodyClass}>
            {/* Color presets */}
            <div className="mb-5">
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">Paleta de Colores</label>
              <div className="flex flex-wrap gap-3">
                {COLOR_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => handleColorPreset(preset)}
                    className="group flex flex-col items-center gap-2 cursor-pointer border-none bg-transparent"
                    title={preset.name}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl shadow-md transition-all ring-offset-2 group-hover:scale-110 ${
                        activeStore.primaryColor === preset.primary ? 'ring-2' : ''
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${preset.primary}, ${preset.accent})`,
                        ringColor: preset.primary,
                      }}
                    >
                      {activeStore.primaryColor === preset.primary && (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="material-symbols-outlined text-white" translate="no" style={{ fontSize: '16px' }}>check</span>
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom colors */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Color Principal</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={activeStore.primaryColor} onChange={handleUpdate('primaryColor')}
                    className="w-10 h-10 rounded-lg cursor-pointer border border-slate-200 dark:border-slate-700 bg-transparent p-0.5"
                  />
                  <input className={`${inputClass} flex-1`} value={activeStore.primaryColor} onChange={handleUpdate('primaryColor')} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Color de Acento</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={activeStore.accentColor} onChange={handleUpdate('accentColor')}
                    className="w-10 h-10 rounded-lg cursor-pointer border border-slate-200 dark:border-slate-700 bg-transparent p-0.5"
                  />
                  <input className={`${inputClass} flex-1`} value={activeStore.accentColor} onChange={handleUpdate('accentColor')} />
                </div>
              </div>
            </div>

            {/* Appearance (light/dark default) */}
            <div className="mt-4">
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">Apariencia por Defecto</label>
              <div className="flex gap-3">
                {[{ value: 'light', label: 'Claro', icon: 'light_mode' }, { value: 'dark', label: 'Oscuro', icon: 'dark_mode' }].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => updateStore(activeStore.id, { theme: opt.value })}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-semibold cursor-pointer transition-all ${
                      activeStore.theme === opt.value
                        ? 'text-white border-transparent'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                    }`}
                    style={activeStore.theme === opt.value ? { background: storePrimary } : {}}
                  >
                    <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px' }}>{opt.icon}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live preview bar */}
            <div className="mt-5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
              <div className="h-2 w-full" style={{ background: `linear-gradient(90deg, ${storePrimary}, ${activeStore.accentColor})` }} />
              <div className="p-3 flex items-center gap-3 bg-slate-50 dark:bg-slate-800">
                <div className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${storePrimary}, ${activeStore.accentColor})` }}>
                  <span className="material-symbols-outlined text-white" translate="no" style={{ fontSize: '14px', fontVariationSettings: "'FILL' 1" }}>storefront</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{activeStore.name}</p>
                  <p className="text-[10px] font-semibold" style={{ color: storePrimary }}>{activeStore.tagline}</p>
                </div>
                <span className="ml-auto px-2 py-0.5 rounded-full text-white text-[10px] font-black" style={{ background: storePrimary }}>Preview</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Modules ─────────────────────────────────── */}
        <div className={sectionClass}>
          <div className={sectionHeaderClass}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${storePrimary}18` }}>
              <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px', color: storePrimary }}>extension</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Módulos Activables</h3>
              <p className="text-xs text-slate-400">Activa solo las funciones que necesitas</p>
            </div>
          </div>
          <div className={sectionBodyClass}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(activeStore.modules).map(([mod, enabled]) => {
                const info = {
                  inventory: { label: 'Inventario',   desc: 'Gestión de productos y stock',        icon: 'inventory' },
                  sales:     { label: 'Ventas',        desc: 'Punto de venta y registro de órdenes', icon: 'point_of_sale' },
                  reports:   { label: 'Reportes',      desc: 'Análisis y métricas de la tienda',    icon: 'bar_chart' },
                  shipping:  { label: 'Envíos',        desc: 'Gestión de envíos y logística',       icon: 'local_shipping' },
                }[mod] ?? { label: mod, desc: '', icon: 'extension' };

                return (
                  <div
                    key={mod}
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      enabled ? 'border-transparent' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50'
                    }`}
                    style={enabled ? { background: `${storePrimary}10`, borderColor: `${storePrimary}40` } : {}}
                    onClick={() => toggleModule(activeStore.id, mod)}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={enabled ? { background: `${storePrimary}20` } : { background: '#f1f5f9' }}>
                      <span className="material-symbols-outlined" translate="no" style={{ fontSize: '20px', color: enabled ? storePrimary : '#94a3b8' }}>{info.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{info.label}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{info.desc}</p>
                    </div>
                    {/* Toggle switch */}
                    <div
                      className="w-10 h-5 rounded-full relative flex-shrink-0 mt-0.5 transition-colors"
                      style={{ background: enabled ? storePrimary : '#cbd5e1' }}
                    >
                      <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all shadow ${enabled ? 'right-0.5' : 'left-0.5'}`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Team Members ──────────────────────────────── */}
        <div className={sectionClass}>
          <div className={sectionHeaderClass}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${storePrimary}18` }}>
              <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px', color: storePrimary }}>group</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Equipo de la Tienda</h3>
              <p className="text-xs text-slate-400">Usuarios y roles asignados</p>
            </div>
          </div>
          <div className={sectionBodyClass}>
            <div className="space-y-3">
              {storeUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                      style={{ background: user === currentUser
                        ? `linear-gradient(135deg, ${storePrimary}, ${activeStore.accentColor})`
                        : ROLE_COLORS[user.role] ?? '#94a3b8'
                      }}
                    >
                      {user.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {user.name}
                        {user.id === currentUser?.id && (
                          <span className="ml-2 text-[10px] font-black px-1.5 py-0.5 rounded-full" style={{ background: `${storePrimary}20`, color: storePrimary }}>Tú</span>
                        )}
                      </p>
                      <p className="text-xs text-slate-400">{user.email}</p>
                    </div>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-[10px] font-black uppercase"
                    style={{ background: `${ROLE_COLORS[user.role] ?? '#94a3b8'}18`, color: ROLE_COLORS[user.role] ?? '#94a3b8' }}
                  >
                    {ROLE_LABELS[user.role]}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-blue-500" translate="no" style={{ fontSize: '16px', marginTop: '1px' }}>info</span>
                <p className="text-xs text-blue-700 dark:text-blue-400">
                  La gestión completa de usuarios estará disponible cuando se integre el backend. Por ahora, las cuentas de demostración son de solo lectura.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Store Info ──────────────────────────────── */}
        <div className={sectionClass}>
          <div className={sectionHeaderClass}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${storePrimary}18` }}>
              <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px', color: storePrimary }}>info</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Información de la Plataforma</h3>
              <p className="text-xs text-slate-400">Identificadores del sistema</p>
            </div>
          </div>
          <div className={`${sectionBodyClass} grid grid-cols-2 md:grid-cols-3 gap-3`}>
            {[
              { label: 'ID de Tienda', value: activeStore.id },
              { label: 'Moneda', value: activeStore.currency },
              { label: 'Tipo de Negocio', value: BUSINESS_TYPES.find(b => b.value === activeStore.businessType)?.label ?? activeStore.businessType },
              { label: 'Módulos Activos', value: Object.values(activeStore.modules).filter(Boolean).length },
              { label: 'Versión Plataforma', value: 'Invenxa v2.0' },
              { label: 'Datos', value: 'localStorage (demo)' },
            ].map(({ label, value }) => (
              <div key={label} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">{label}</p>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 truncate">{value}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Settings;
