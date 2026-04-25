/**
 * Dashboard.jsx — Dynamic store-aware main dashboard.
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { WEEKLY_REVENUE } from '../data/storeData';

const BUSINESS_ICONS = {
  technology: 'devices',
  fashion:    'checkroom',
  food:       'restaurant',
};

const StatusBadge = ({ status }) => {
  const cfg = {
    active:       { label: 'Activo',      bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400' },
    low_stock:    { label: 'Bajo Stock',  bg: 'bg-amber-50 dark:bg-amber-900/20',     text: 'text-amber-700 dark:text-amber-400' },
    out_of_stock: { label: 'Sin Stock',   bg: 'bg-red-50 dark:bg-red-900/20',         text: 'text-red-700 dark:text-red-400' },
  };
  const s = cfg[status] ?? cfg.active;
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wide ${s.bg} ${s.text}`}>
      {s.label}
    </span>
  );
};

const Dashboard = () => {
  const { activeStore, storeProducts, storeSales, currentUser } = useStore();
  const navigate = useNavigate();

  if (!activeStore) return null;

  const storePrimary = activeStore.primaryColor;
  const weeklyData   = WEEKLY_REVENUE[activeStore.id] ?? [];
  const maxRevenue   = Math.max(...weeklyData.map((d) => d.revenue), 1);

  const lowStockItems  = storeProducts.filter((p) => p.status === 'low_stock' || p.status === 'out_of_stock');
  const recentSales    = storeSales.slice(0, 5);
  const totalRevenue   = storeSales.filter((s) => s.status === 'completed').reduce((acc, s) => acc + s.amount, 0);
  const totalSaleCount = storeSales.filter((s) => s.status === 'completed').length;

  const kpis = [
    {
      label: 'Ingresos Totales',
      value: `$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: 'payments',
      change: `+${activeStore.stats.revenueGrowth}%`,
      changePositive: true,
    },
    {
      label: 'Ventas Totales',
      value: totalSaleCount.toLocaleString(),
      icon: 'shopping_bag',
      change: `+${activeStore.stats.salesGrowth}%`,
      changePositive: true,
    },
    {
      label: 'Productos',
      value: storeProducts.length.toLocaleString(),
      icon: 'inventory_2',
      change: `${lowStockItems.length} alertas`,
      changePositive: lowStockItems.length === 0,
    },
    {
      label: 'Alertas de Stock',
      value: lowStockItems.length.toString(),
      icon: 'warning',
      change: lowStockItems.length > 0 ? 'Requiere atención' : 'Todo en orden',
      changePositive: lowStockItems.length === 0,
      urgent: lowStockItems.length > 0,
    },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span
              className="material-symbols-outlined"
              translate="no"
              style={{ fontSize: '16px', color: storePrimary }}
            >
              {BUSINESS_ICONS[activeStore.businessType] ?? 'storefront'}
            </span>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: storePrimary }}>
              {activeStore.name}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Hola, {currentUser?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium mt-1 text-sm">
            {activeStore.tagline} · Resumen de hoy
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/reportes')}
            className="bg-slate-100 dark:bg-slate-800 px-5 py-2.5 rounded-xl text-slate-700 dark:text-slate-200 text-sm font-semibold flex items-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border-none cursor-pointer"
          >
            <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px' }}>analytics</span>
            Reportes
          </button>
          <button
            onClick={() => navigate('/productos')}
            className="px-6 py-2.5 rounded-xl text-white text-sm font-bold flex items-center gap-2 transition-all border-none cursor-pointer shadow-lg hover:opacity-90"
            style={{ background: `linear-gradient(135deg, ${storePrimary}, ${activeStore.accentColor})`, boxShadow: `0 4px 14px ${storePrimary}40` }}
          >
            <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px' }}>add</span>
            Nuevo Producto
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
              kpi.urgent
                ? 'border-l-4 border-slate-100 dark:border-slate-800'
                : 'border-slate-100 dark:border-slate-800'
            }`}
            style={kpi.urgent ? { borderLeftColor: '#ef4444' } : {}}
          >
            <div className="flex justify-between items-start mb-4">
              <div
                className="p-2.5 rounded-xl"
                style={{ background: `${storePrimary}18` }}
              >
                <span className="material-symbols-outlined" translate="no" style={{ fontSize: '20px', color: storePrimary }}>{kpi.icon}</span>
              </div>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                kpi.changePositive
                  ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30'
                  : 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30'
              }`}>{kpi.change}</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">{kpi.label}</p>
            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mt-1">{kpi.value}</h3>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6">

        {/* Revenue Chart */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Ingresos por Día</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Últimos 7 días · {activeStore.currency}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total semana</p>
                <p className="text-xl font-black text-slate-900 dark:text-white">
                  ${weeklyData.reduce((a, d) => a + d.revenue, 0).toLocaleString()}
                </p>
              </div>
            </div>
            <div className="flex items-end justify-between gap-3" style={{ height: '200px' }}>
              {weeklyData.map(({ day, revenue, sales }) => (
                <div key={day} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    ${revenue.toLocaleString()}
                  </div>
                  <div className="w-full flex items-end" style={{ height: '160px' }}>
                    <div
                      className="w-full rounded-t-lg transition-all duration-300 group-hover:opacity-80"
                      style={{
                        height: `${(revenue / maxRevenue) * 100}%`,
                        background: `linear-gradient(to top, ${storePrimary}, ${activeStore.accentColor})`,
                        opacity: 0.7,
                      }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{day}</span>
                  <span className="text-[10px] text-slate-300 dark:text-slate-600">{sales} ventas</span>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock Alert Table */}
          {lowStockItems.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="p-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-red-500" translate="no" style={{ fontSize: '20px' }}>warning</span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Alertas de Inventario</h3>
                  <span className="px-2 py-0.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-black rounded-full">{lowStockItems.length}</span>
                </div>
                <button
                  onClick={() => navigate('/productos')}
                  className="text-sm font-bold bg-transparent border-none cursor-pointer hover:underline"
                  style={{ color: storePrimary }}
                >
                  Ver productos
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 text-[10px] uppercase font-black tracking-widest">
                    <tr>
                      <th className="px-6 py-3">Producto</th>
                      <th className="px-6 py-3">SKU</th>
                      <th className="px-6 py-3 text-center">Stock</th>
                      <th className="px-6 py-3 text-right">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                    {lowStockItems.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {item.image
                              ? <img src={item.image} alt={item.name} className="w-8 h-8 rounded-lg object-cover" />
                              : <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                  <span className="material-symbols-outlined text-slate-400" translate="no" style={{ fontSize: '16px' }}>inventory_2</span>
                                </div>
                            }
                            <span className="text-sm font-semibold text-slate-900 dark:text-white">{item.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-mono text-[11px] text-slate-400">{item.sku}</td>
                        <td className="px-6 py-4 text-center text-sm font-bold text-red-600 dark:text-red-400">{item.stock}</td>
                        <td className="px-6 py-4 text-right"><StatusBadge status={item.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div className="col-span-12 lg:col-span-4 space-y-6">

          {/* Recent Sales */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Ventas Recientes</h3>
              <button
                onClick={() => navigate('/ventas')}
                className="text-xs font-bold bg-transparent border-none cursor-pointer hover:underline"
                style={{ color: storePrimary }}
              >
                Ver todas
              </button>
            </div>
            {recentSales.length === 0 ? (
              <div className="text-center py-8 text-slate-400 dark:text-slate-600">
                <span className="material-symbols-outlined text-4xl" translate="no">shopping_bag</span>
                <p className="text-xs mt-2">Sin ventas aún</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentSales.map((sale) => (
                  <div key={sale.id} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-800/50 last:border-0">
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">{sale.customer}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{sale.product} · {sale.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">${sale.amount.toFixed(2)}</p>
                      <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                        sale.status === 'completed' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' :
                        sale.status === 'pending'   ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400' :
                        'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                      }`}>
                        {sale.status === 'completed' ? 'Completada' : sale.status === 'pending' ? 'Pendiente' : sale.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div
            className="rounded-2xl p-6 relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${storePrimary}, ${activeStore.accentColor})` }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-black/10 translate-y-1/2 -translate-x-1/2" />
            <div className="relative z-10">
              <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-1">Acciones rápidas</p>
              <h4 className="text-white text-xl font-black mb-5">¿Qué necesitas hoy?</h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Nueva Venta',    icon: 'add_shopping_cart', path: '/ventas' },
                  { label: 'Agregar Producto', icon: 'add_box',        path: '/productos' },
                  { label: 'Ver Reportes',   icon: 'bar_chart',        path: '/reportes' },
                  { label: 'Configurar',     icon: 'tune',             path: '/config' },
                ].map((action) => (
                  <button
                    key={action.label}
                    onClick={() => navigate(action.path)}
                    className="flex flex-col items-center gap-1.5 py-3 px-2 bg-white/15 backdrop-blur hover:bg-white/25 rounded-xl border border-white/20 cursor-pointer transition-all text-white"
                  >
                    <span className="material-symbols-outlined" translate="no" style={{ fontSize: '22px' }}>{action.icon}</span>
                    <span className="text-[10px] font-bold text-center leading-tight">{action.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Top Productos</h3>
            <div className="space-y-3">
              {storeProducts.slice(0, 4).map((p, i) => (
                <div key={p.id} className="flex items-center gap-3">
                  <span className="text-xs font-black text-slate-300 dark:text-slate-700 w-4">#{i + 1}</span>
                  {p.image
                    ? <img src={p.image} alt={p.name} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                    : <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-slate-400" translate="no" style={{ fontSize: '16px' }}>inventory_2</span>
                      </div>
                  }
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-800 dark:text-white truncate">{p.name}</p>
                    <p className="text-[10px] text-slate-400">${p.price.toFixed(2)} · {p.stock} uds.</p>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
