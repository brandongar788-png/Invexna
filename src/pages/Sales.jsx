/**
 * Sales.jsx — POS-style sales registration and history.
 */
import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';

const SALE_STATUS_CFG = {
  completed: { label: 'Completada', bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400' },
  pending:   { label: 'Pendiente',  bg: 'bg-amber-50 dark:bg-amber-900/20',     text: 'text-amber-700 dark:text-amber-400' },
  shipped:   { label: 'Enviado',    bg: 'bg-blue-50 dark:bg-blue-900/20',       text: 'text-blue-700 dark:text-blue-400' },
  refunded:  { label: 'Reembolso', bg: 'bg-slate-100 dark:bg-slate-800',        text: 'text-slate-500 dark:text-slate-400' },
};

const Sales = () => {
  const { activeStore, storeProducts, storeSales, registerSale, can } = useStore();
  const storePrimary = activeStore?.primaryColor ?? '#6366f1';

  // POS form state
  const [selectedProduct, setSelectedProduct] = useState('');
  const [customer,        setCustomer]         = useState('');
  const [qty,             setQty]              = useState(1);
  const [saleSuccess,     setSaleSuccess]      = useState(false);

  // History filters
  const [search, setSearch]   = useState('');
  const [status, setStatus]   = useState('all');

  const availableProducts = storeProducts.filter((p) => p.stock > 0);

  const selectedProductObj = storeProducts.find((p) => p.id === selectedProduct);
  const saleTotal = selectedProductObj ? (selectedProductObj.price * qty).toFixed(2) : '0.00';

  const handleRegisterSale = (e) => {
    e.preventDefault();
    if (!selectedProduct || !customer) return;
    registerSale(activeStore.id, {
      product:   selectedProductObj.name,
      productId: selectedProduct,
      customer,
      amount:    parseFloat(saleTotal),
      qty,
    });
    setSaleSuccess(true);
    setSelectedProduct('');
    setCustomer('');
    setQty(1);
    setTimeout(() => setSaleSuccess(false), 3000);
  };

  const filteredSales = useMemo(() => {
    return storeSales.filter((s) => {
      const matchSearch = !search || s.customer.toLowerCase().includes(search.toLowerCase()) || s.orderId.toLowerCase().includes(search.toLowerCase()) || s.product.toLowerCase().includes(search.toLowerCase());
      const matchStatus = status === 'all' || s.status === status;
      return matchSearch && matchStatus;
    });
  }, [storeSales, search, status]);

  const totalRevenue = storeSales.filter((s) => s.status === 'completed').reduce((a, s) => a + s.amount, 0);
  const todaySales = storeSales.filter((s) => s.date === new Date().toISOString().split('T')[0] && s.status === 'completed');

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Punto de Venta</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Registra y gestiona las ventas de tu tienda</p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* POS Panel */}
        {can('register_sale') && (
          <div className="col-span-12 lg:col-span-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden sticky top-20">
              {/* Header */}
              <div className="p-5 border-b border-slate-100 dark:border-slate-800" style={{ background: `${storePrimary}10` }}>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined" translate="no" style={{ fontSize: '20px', color: storePrimary }}>point_of_sale</span>
                  <h3 className="font-bold text-slate-900 dark:text-white">Nueva Venta</h3>
                </div>
              </div>

              <form onSubmit={handleRegisterSale} className="p-5 space-y-4">
                {/* Success banner */}
                {saleSuccess && (
                  <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl px-4 py-3">
                    <span className="material-symbols-outlined text-emerald-500" translate="no" style={{ fontSize: '18px' }}>check_circle</span>
                    <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">Venta registrada con éxito</p>
                  </div>
                )}

                {/* Product select */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Producto</label>
                  <select
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:border-transparent transition-all"
                    style={{ '--tw-ring-color': storePrimary }}
                    value={selectedProduct}
                    onChange={(e) => { setSelectedProduct(e.target.value); setQty(1); }}
                    required
                  >
                    <option value="">— Seleccionar producto —</option>
                    {availableProducts.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} · ${p.price.toFixed(2)} · {p.stock} disp.</option>
                    ))}
                  </select>
                  {availableProducts.length === 0 && (
                    <p className="text-xs text-amber-500 mt-1">No hay productos con stock disponible.</p>
                  )}
                </div>

                {/* Selected product preview */}
                {selectedProductObj && (
                  <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                    {selectedProductObj.image
                      ? <img src={selectedProductObj.image} alt="" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                      : <div className="w-12 h-12 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                          <span className="material-symbols-outlined text-slate-400" translate="no" style={{ fontSize: '20px' }}>inventory_2</span>
                        </div>
                    }
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{selectedProductObj.name}</p>
                      <p className="text-xs text-slate-400">{selectedProductObj.category} · {selectedProductObj.stock} en stock</p>
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Cantidad</label>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setQty(Math.max(1, qty - 1))}
                      className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-none cursor-pointer text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors font-bold text-lg"
                    >−</button>
                    <input
                      type="number" min="1" max={selectedProductObj?.stock ?? 999}
                      value={qty}
                      onChange={(e) => setQty(Math.max(1, Math.min(parseInt(e.target.value) || 1, selectedProductObj?.stock ?? 999)))}
                      className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-center font-bold text-slate-900 dark:text-white outline-none"
                    />
                    <button type="button" onClick={() => setQty(Math.min(selectedProductObj?.stock ?? 999, qty + 1))}
                      className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-none cursor-pointer text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors font-bold text-lg"
                    >+</button>
                  </div>
                </div>

                {/* Customer */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Cliente</label>
                  <input
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 transition-all"
                    placeholder="Nombre del cliente"
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    required
                  />
                </div>

                {/* Total */}
                <div className="rounded-xl p-4 border-2 border-dashed" style={{ borderColor: `${storePrimary}40`, background: `${storePrimary}08` }}>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Total a cobrar</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white">${saleTotal}</span>
                  </div>
                  {selectedProductObj && qty > 1 && (
                    <p className="text-xs text-slate-400 mt-1 text-right">{qty} × ${selectedProductObj.price.toFixed(2)}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!selectedProduct || !customer}
                  className="w-full py-3 rounded-xl text-white font-bold text-sm border-none cursor-pointer hover:opacity-90 transition-all shadow-lg disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: `linear-gradient(135deg, ${storePrimary}, ${activeStore?.accentColor ?? storePrimary})`, boxShadow: `0 4px 14px ${storePrimary}40` }}
                >
                  <span className="flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px' }}>point_of_sale</span>
                    Registrar Venta
                  </span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Sales History */}
        <div className={`col-span-12 ${can('register_sale') ? 'lg:col-span-8' : ''}`}>
          {/* Summary KPIs */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              { label: 'Total Ingresos', value: `$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: 'payments' },
              { label: 'Ventas Totales', value: storeSales.filter(s => s.status === 'completed').length, icon: 'shopping_bag' },
              { label: 'Ventas Hoy', value: todaySales.length, icon: 'today' },
            ].map((kpi) => (
              <div key={kpi.label} className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 text-center">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ background: `${storePrimary}18` }}>
                  <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px', color: storePrimary }}>{kpi.icon}</span>
                </div>
                <p className="text-lg font-black text-slate-900 dark:text-white">{kpi.value}</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{kpi.label}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-4">
            <div className="flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 gap-2 flex-1 min-w-[200px] shadow-sm">
              <span className="material-symbols-outlined text-slate-400" translate="no" style={{ fontSize: '16px' }}>search</span>
              <input className="bg-transparent border-none outline-none text-sm flex-1 text-slate-800 dark:text-slate-200 placeholder:text-slate-400" placeholder="Buscar orden, cliente…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-2">
              {['all', 'completed', 'pending', 'shipped', 'refunded'].map((s) => (
                <button key={s} onClick={() => setStatus(s)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${status === s ? 'text-white border-transparent' : 'bg-white dark:bg-slate-900 text-slate-500 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}
                  style={status === s ? { background: storePrimary } : {}}
                >
                  {s === 'all' ? 'Todas' : SALE_STATUS_CFG[s]?.label ?? s}
                </button>
              ))}
            </div>
          </div>

          {/* Sales table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
            {filteredSales.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                <span className="material-symbols-outlined text-4xl mb-2" translate="no">shopping_bag</span>
                <p className="text-sm">No hay ventas que mostrar.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-[10px] uppercase font-black tracking-widest text-slate-400">
                    <tr>
                      <th className="px-6 py-4">Orden</th>
                      <th className="px-6 py-4">Cliente</th>
                      <th className="px-6 py-4">Producto</th>
                      <th className="px-6 py-4 text-center">Qty</th>
                      <th className="px-6 py-4 text-right">Total</th>
                      <th className="px-6 py-4 text-center">Estado</th>
                      <th className="px-6 py-4 text-right">Fecha</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                    {filteredSales.map((sale) => {
                      const cfg = SALE_STATUS_CFG[sale.status] ?? SALE_STATUS_CFG.completed;
                      return (
                        <tr key={sale.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                          <td className="px-6 py-4 font-mono text-xs font-bold text-slate-500 dark:text-slate-400">{sale.orderId}</td>
                          <td className="px-6 py-4 text-sm font-semibold text-slate-800 dark:text-white">{sale.customer}</td>
                          <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{sale.product}</td>
                          <td className="px-6 py-4 text-center text-sm text-slate-600 dark:text-slate-300">{sale.qty}</td>
                          <td className="px-6 py-4 text-right text-sm font-black text-slate-900 dark:text-white">${sale.amount.toFixed(2)}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${cfg.bg} ${cfg.text}`}>{cfg.label}</span>
                          </td>
                          <td className="px-6 py-4 text-right text-xs text-slate-400">{sale.date}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;
