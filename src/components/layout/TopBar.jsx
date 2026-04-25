/**
 * TopBar.jsx — Store-aware top navigation bar.
 */
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const PAGE_TITLES = {
  '/':          { title: 'Panel Principal', icon: 'dashboard' },
  '/productos': { title: 'Gestión de Productos', icon: 'inventory_2' },
  '/ventas':    { title: 'Punto de Venta', icon: 'point_of_sale' },
  '/reportes':  { title: 'Reportes & Análisis', icon: 'bar_chart' },
  '/envios':    { title: 'Gestión de Envíos', icon: 'local_shipping' },
  '/config':    { title: 'Configuración de Tienda', icon: 'settings' },
};

const Topbar = () => {
  const { currentUser, activeStore, storeProducts } = useStore();
  const navigate  = useNavigate();
  const location  = useLocation();
  const [isDark, setIsDark]     = useState(() => document.documentElement.classList.contains('dark'));
  const [search, setSearch]     = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const pageInfo = PAGE_TITLES[location.pathname] ?? { title: 'Invenxa', icon: 'home' };
  const lowStockCount = storeProducts.filter((p) => p.status === 'low_stock' || p.status === 'out_of_stock').length;
  const storePrimary = activeStore?.primaryColor ?? '#6366f1';

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, [activeStore]);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  const filteredProducts = search.length > 1
    ? storeProducts.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku?.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <header className="flex justify-between items-center w-full px-8 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl sticky top-0 z-40 border-b border-slate-100 dark:border-slate-800 shadow-sm shadow-slate-200/30 dark:shadow-none transition-colors duration-300">
      {/* Left: breadcrumb title */}
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `${storePrimary}20` }}
        >
          <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px', color: storePrimary }}>{pageInfo.icon}</span>
        </div>
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight leading-none">{pageInfo.title}</h2>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium leading-none mt-0.5" translate="no">{activeStore?.name}</p>
        </div>
      </div>

      {/* Center: search */}
      <div className="hidden md:flex relative">
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full border border-slate-200/50 dark:border-slate-700 focus-within:border-blue-400 dark:focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-900/50 transition-all w-56">
          <span className="material-symbols-outlined text-slate-400 mr-2" translate="no" style={{ fontSize: '16px' }}>search</span>
          <input
            className="bg-transparent border-none focus:ring-0 focus:outline-none text-sm w-full text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setShowSearch(true)}
            onBlur={() => setTimeout(() => setShowSearch(false), 200)}
          />
          {search && (
            <button onClick={() => setSearch('')} className="border-none bg-transparent cursor-pointer text-slate-400 hover:text-slate-600 p-0">
              <span className="material-symbols-outlined" translate="no" style={{ fontSize: '14px' }}>close</span>
            </button>
          )}
        </div>
        {/* Search dropdown */}
        {showSearch && filteredProducts.length > 0 && (
          <div className="absolute top-full left-0 mt-2 w-72 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50">
            {filteredProducts.slice(0, 5).map((p) => (
              <button
                key={p.id}
                onClick={() => { navigate('/productos'); setSearch(''); }}
                className="flex items-center gap-3 w-full px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors border-none bg-transparent cursor-pointer text-left"
              >
                {p.image
                  ? <img src={p.image} alt={p.name} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                  : <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-slate-400" translate="no" style={{ fontSize: '16px' }}>inventory_2</span>
                    </div>
                }
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">{p.name}</p>
                  <p className="text-xs text-slate-400">${p.price.toFixed(2)} · Stock: {p.stock}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-1">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors rounded-xl cursor-pointer border-none bg-transparent flex items-center justify-center"
          title={isDark ? 'Modo claro' : 'Modo oscuro'}
        >
          <span className="material-symbols-outlined" translate="no" style={{ fontSize: '20px' }}>{isDark ? 'light_mode' : 'dark_mode'}</span>
        </button>

        {/* Alerts bell */}
        <button
          className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-xl relative border-none bg-transparent cursor-pointer flex items-center justify-center text-slate-500 dark:text-slate-400"
          title="Alertas de stock"
          onClick={() => navigate('/productos')}
        >
          <span className="material-symbols-outlined" translate="no" style={{ fontSize: '20px' }}>notifications</span>
          {lowStockCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center text-[9px] font-black text-white">
              {lowStockCount}
            </span>
          )}
        </button>

        {/* Settings shortcut */}
        <button
          onClick={() => navigate('/config')}
          className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-xl border-none bg-transparent cursor-pointer flex items-center justify-center text-slate-500 dark:text-slate-400"
        >
          <span className="material-symbols-outlined" translate="no" style={{ fontSize: '20px' }}>settings</span>
        </button>

        {/* User avatar */}
        {currentUser && (
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black text-white cursor-pointer ml-1 hover:opacity-90 transition-opacity flex-shrink-0"
            style={{ background: `linear-gradient(135deg, ${storePrimary}, ${activeStore?.accentColor ?? storePrimary})` }}
            title={currentUser.name}
            onClick={() => navigate('/config')}
          >
            {currentUser.avatar}
          </div>
        )}
      </div>
    </header>
  );
};

export default Topbar;
