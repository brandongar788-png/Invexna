/**
 * Sidebar.jsx — Dynamic, store-aware navigation sidebar.
 * Adapts menu based on active store modules and user role.
 */
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const ROLE_LABELS = { admin: 'Administrador', employee: 'Empleado', cashier: 'Cajero' };

const ALL_NAV_ITEMS = [
  { name: 'Panel',      path: '/',          icon: 'dashboard',   permission: 'view_dashboard', always: true },
  { name: 'Productos',  path: '/productos', icon: 'inventory_2', permission: 'manage_products', module: 'inventory' },
  { name: 'Ventas',     path: '/ventas',    icon: 'point_of_sale', permission: 'register_sale', module: 'sales' },
  { name: 'Reportes',   path: '/reportes',  icon: 'bar_chart',   permission: 'view_reports',   module: 'reports' },
  { name: 'Envíos',     path: '/envios',    icon: 'local_shipping', permission: 'view_dashboard', module: 'shipping' },
  { name: 'Configuración', path: '/config', icon: 'settings',    permission: 'manage_settings', always: true },
];

const Sidebar = () => {
  const { currentUser, activeStore, logout, can } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Filter nav items by permissions + active modules
  const visibleItems = ALL_NAV_ITEMS.filter((item) => {
    if (!can(item.permission)) return false;
    if (item.always) return true;
    if (item.module && activeStore) {
      return activeStore.modules[item.module] !== false;
    }
    return true;
  });

  const storePrimary = activeStore?.primaryColor ?? '#6366f1';

  return (
    <aside
      style={{ width: '256px', minWidth: '256px' }}
      className="fixed left-0 top-0 h-screen flex flex-col py-6 bg-white dark:bg-slate-900 border-r border-slate-200/60 dark:border-slate-800 z-50 transition-colors duration-300"
    >
      {/* Store brand */}
      <div className="px-5 mb-8">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0"
            style={{ background: `linear-gradient(135deg, ${storePrimary}, ${activeStore?.accentColor ?? storePrimary})` }}
          >
            <span
              className="material-symbols-outlined text-white"
              translate="no"
              style={{ fontVariationSettings: "'FILL' 1", fontSize: '18px' }}
            >storefront</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-black text-slate-900 dark:text-white truncate" translate="no">
              {activeStore?.name ?? 'Invenxa'}
            </p>
            <p className="text-[10px] font-bold tracking-widest uppercase truncate" style={{ color: storePrimary }}>
              {activeStore?.tagline ?? 'SaaS Platform'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 px-3 overflow-y-auto">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600 px-3 mb-2">
          Menú Principal
        </p>
        {visibleItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 no-underline ${
                isActive
                  ? 'font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50 font-medium'
              }`
            }
            style={({ isActive }) =>
              isActive
                ? {
                    backgroundColor: `${storePrimary}18`,
                    color: storePrimary,
                    borderLeft: `3px solid ${storePrimary}`,
                    borderRadius: '0 12px 12px 0',
                    paddingLeft: '10px',
                  }
                : {}
            }
          >
            <span className="material-symbols-outlined" translate="no" style={{ fontSize: '20px' }}>{item.icon}</span>
            <span className="tracking-wide">{item.name}</span>
          </NavLink>
        ))}

        {/* Modules section */}
        {can('manage_settings') && activeStore && (
          <div className="pt-4">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600 px-3 mb-2">
              Módulos Activos
            </p>
            {Object.entries(activeStore.modules).map(([mod, enabled]) => {
              const modInfo = { inventory: { label: 'Inventario', icon: 'inventory' }, sales: { label: 'Ventas', icon: 'point_of_sale' }, reports: { label: 'Reportes', icon: 'bar_chart' }, shipping: { label: 'Envíos', icon: 'local_shipping' } };
              const info = modInfo[mod];
              return (
                <div key={mod} className="flex items-center justify-between px-3 py-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                    <span className="material-symbols-outlined" translate="no" style={{ fontSize: '14px' }}>{info.icon}</span>
                    {info.label}
                  </div>
                  <div
                    className="w-7 h-4 rounded-full relative cursor-pointer transition-colors"
                    style={{ background: enabled ? storePrimary : '#cbd5e1' }}
                    title={`${enabled ? 'Desactivar' : 'Activar'} ${info.label}`}
                  >
                    <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all shadow ${enabled ? 'right-0.5' : 'left-0.5'}`} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </nav>

      {/* User profile + logout */}
      <div className="mt-auto pt-4 border-t border-slate-200/50 dark:border-slate-800 mx-3">
        {currentUser && (
          <div className="flex items-center gap-3 px-3 py-2.5 mb-1 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0"
              style={{ background: activeStore?.primaryColor ?? '#6366f1' }}
            >
              {currentUser.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">{ROLE_LABELS[currentUser.role]}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all duration-200 bg-transparent border-none text-sm font-medium cursor-pointer"
        >
          <span className="material-symbols-outlined" translate="no" style={{ fontSize: '20px' }}>logout</span>
          <span className="tracking-wide">Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
