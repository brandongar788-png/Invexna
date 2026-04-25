/**
 * Reports.jsx — Analytics & reporting page.
 */
import React, { useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { WEEKLY_REVENUE } from '../data/storeData';

const Reports = () => {
  const { activeStore, storeProducts, storeSales } = useStore();
  const storePrimary = activeStore?.primaryColor ?? '#6366f1';
  const weeklyData   = WEEKLY_REVENUE[activeStore?.id] ?? [];
  const maxRevenue   = Math.max(...weeklyData.map((d) => d.revenue), 1);
  const maxSales     = Math.max(...weeklyData.map((d) => d.sales), 1);

  // Computed metrics
  const completedSales = storeSales.filter((s) => s.status === 'completed');
  const totalRevenue   = completedSales.reduce((a, s) => a + s.amount, 0);
  const avgOrderValue  = completedSales.length ? totalRevenue / completedSales.length : 0;

  // Category breakdown
  const categoryData = useMemo(() => {
    const map = {};
    storeProducts.forEach((p) => {
      if (!map[p.category]) map[p.category] = { count: 0, value: 0 };
      map[p.category].count += 1;
      map[p.category].value += p.price * p.stock;
    });
    return Object.entries(map).map(([cat, data]) => ({
      category: cat,
      products: data.count,
      value: data.value,
    })).sort((a, b) => b.value - a.value);
  }, [storeProducts]);

  const maxCatValue = Math.max(...categoryData.map((c) => c.value), 1);

  // Stock health
  const stockHealth = useMemo(() => ({
    active:       storeProducts.filter((p) => p.status === 'active').length,
    low_stock:    storeProducts.filter((p) => p.status === 'low_stock').length,
    out_of_stock: storeProducts.filter((p) => p.status === 'out_of_stock').length,
    total:        storeProducts.length,
  }), [storeProducts]);

  const topProducts = useMemo(() => {
    const map = {};
    storeSales.filter((s) => s.status === 'completed').forEach((s) => {
      if (!map[s.product]) map[s.product] = { revenue: 0, count: 0 };
      map[s.product].revenue += s.amount;
      map[s.product].count   += s.qty ?? 1;
    });
    return Object.entries(map)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, [storeSales]);

  const maxTopRevenue = Math.max(...topProducts.map((t) => t.revenue), 1);

  const CATEGORY_COLORS = ['#6366f1','#ec4899','#f59e0b','#10b981','#3b82f6','#8b5cf6'];

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Reportes & Análisis</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Visión general del rendimiento de {activeStore?.name}</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
          { label: 'Ingresos Totales', value: `$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: 'payments', color: storePrimary },
          { label: 'Ventas Completadas', value: completedSales.length, icon: 'shopping_bag', color: '#10b981' },
          { label: 'Valor Promedio', value: `$${avgOrderValue.toFixed(2)}`, icon: 'receipt_long', color: '#f59e0b' },
          { label: 'Total Productos', value: storeProducts.length, icon: 'inventory_2', color: '#8b5cf6' },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md hover:-translate-y-0.5 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl" style={{ background: `${kpi.color}18` }}>
                <span className="material-symbols-outlined" translate="no" style={{ fontSize: '20px', color: kpi.color }}>{kpi.icon}</span>
              </div>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{kpi.label}</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Revenue Chart */}
        <div className="col-span-12 lg:col-span-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 mb-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Ingresos vs Ventas (7 días)</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Comparativa diaria de la última semana</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-bold">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full" style={{ background: storePrimary }} />
                  Ingresos
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full" style={{ background: activeStore?.accentColor ?? '#8b5cf6' }} />
                  Ventas
                </span>
              </div>
            </div>

            {/* Dual bars */}
            <div className="flex items-end justify-between gap-3" style={{ height: '220px' }}>
              {weeklyData.map(({ day, revenue, sales }) => (
                <div key={day} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="text-[9px] font-bold text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    ${revenue.toLocaleString()}
                  </div>
                  <div className="w-full flex gap-0.5 items-end" style={{ height: '180px' }}>
                    <div
                      className="flex-1 rounded-t-lg transition-all duration-300 group-hover:brightness-110"
                      style={{ height: `${(revenue / maxRevenue) * 100}%`, background: storePrimary, opacity: 0.8 }}
                    />
                    <div
                      className="flex-1 rounded-t-lg transition-all duration-300 group-hover:brightness-110"
                      style={{ height: `${(sales / maxSales) * 100}%`, background: activeStore?.accentColor ?? '#8b5cf6', opacity: 0.8 }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Products by Revenue */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-5">Productos más Vendidos</h3>
            {topProducts.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <span className="material-symbols-outlined text-3xl" translate="no">bar_chart</span>
                <p className="text-sm mt-2">No hay datos de ventas aún.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {topProducts.map((product, i) => (
                  <div key={product.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-slate-300 dark:text-slate-600 w-4">#{i + 1}</span>
                        <span className="text-sm font-semibold text-slate-800 dark:text-white">{product.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-black text-slate-900 dark:text-white">${product.revenue.toFixed(2)}</span>
                        <span className="text-xs text-slate-400 ml-2">{product.count} uds.</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${(product.revenue / maxTopRevenue) * 100}%`, background: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="col-span-12 lg:col-span-4 space-y-6">

          {/* Stock Health Donut-style */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-5">Salud del Inventario</h3>
            {stockHealth.total === 0 ? (
              <p className="text-sm text-slate-400 text-center py-4">Sin productos registrados.</p>
            ) : (
              <div className="space-y-3">
                {[
                  { key: 'active',       label: 'En Stock',    color: '#10b981', count: stockHealth.active },
                  { key: 'low_stock',    label: 'Bajo Stock',  color: '#f59e0b', count: stockHealth.low_stock },
                  { key: 'out_of_stock', label: 'Sin Stock',   color: '#ef4444', count: stockHealth.out_of_stock },
                ].map((s) => (
                  <div key={s.key}>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-600 dark:text-slate-300 flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                        {s.label}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">{s.count} / {stockHealth.total}</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${(s.count / stockHealth.total) * 100}%`, background: s.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Category breakdown */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-5">Valor por Categoría</h3>
            {categoryData.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-4">Sin categorías.</p>
            ) : (
              <div className="space-y-4">
                {categoryData.slice(0, 5).map((cat, i) => (
                  <div key={cat.category}>
                    <div className="flex justify-between items-center mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }} />
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{cat.category}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{cat.products} prods.</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${(cat.value / maxCatValue) * 100}%`, background: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1 text-right">${cat.value.toLocaleString('en-US', { maximumFractionDigits: 0 })} en valor</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sales status breakdown */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Estado de Órdenes</h3>
            <div className="space-y-2">
              {['completed','pending','shipped','refunded'].map((st) => {
                const count = storeSales.filter((s) => s.status === st).length;
                const pct   = storeSales.length ? Math.round((count / storeSales.length) * 100) : 0;
                const colors = { completed:'#10b981', pending:'#f59e0b', shipped:'#3b82f6', refunded:'#94a3b8' };
                const labels = { completed:'Completadas', pending:'Pendientes', shipped:'Enviadas', refunded:'Reembolsos' };
                return (
                  <div key={st} className="flex items-center justify-between py-2">
                    <span className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: colors[st] }} />
                      {labels[st]}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{count}</span>
                      <span className="text-xs text-slate-400">({pct}%)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
