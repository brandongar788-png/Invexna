import React, { useState } from 'react';

const Movements = () => {
  const transactions = [
    { id: 'MV-8923-X', item: 'Piston Assembly K-4', type: 'Inbound', quantity: 150, reason: 'Restock from Supplier', status: 'Completed', time: 'Oct 24, 14:20', icon: 'precision_manufacturing' },
    { id: 'MV-8924-B', item: 'Terminal Station v2', type: 'Outbound', quantity: -12, reason: 'Store Deployment', status: 'Pending', time: 'Oct 24, 16:45', icon: 'laptop_mac' },
    { id: 'MV-8925-C', item: 'Fiber Optic Coil (2km)', type: 'Inbound', quantity: 5, reason: 'Return Merchandise', status: 'Cancelled', time: 'Oct 23, 09:12', icon: 'cable' },
    { id: 'MV-8926-M', item: 'Circuit Board G-Series', type: 'Inbound', quantity: 2400, reason: 'Warehouse Transfer', status: 'Completed', time: 'Oct 22, 11:30', icon: 'settings_input_component' },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Summary Header Bento Section */}
      <div className="grid grid-cols-12 gap-6 mb-10">
        <div className="col-span-12 lg:col-span-8 p-8 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-slate-100">
          <div>
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Velocidad de Inventario</h3>
            <p className="text-on-surface-variant text-sm max-w-lg">Track all inbound acquisitions and outbound fulfillments across the global supply chain with real-time institutional accuracy.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-12">
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-1">Active Shipments</p>
              <p className="text-2xl font-black text-primary">1,284</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-1">Pending Returns</p>
              <p className="text-2xl font-black text-error">42</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-1">Avg. Cycle Time</p>
              <p className="text-2xl font-black text-primary-container">4.2h</p>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 p-8 rounded-xl bg-primary-container text-white flex flex-col justify-center items-center text-center shadow-lg shadow-primary/10">
          <span className="material-symbols-outlined text-4xl mb-4 text-white/50" translate="no">add_box</span>
          <h4 className="text-lg font-bold mb-2">Log New Activity</h4>
          <p className="text-xs text-white/70 mb-6 px-4">Manually record stock adjustments or direct transfers into the primary ledger.</p>
          <button className="bg-white text-primary px-6 py-3 rounded-md font-bold text-sm hover:scale-[0.98] transition-all shadow-md">
            Record New Movement
          </button>
        </div>
      </div>

      {/* Main Data Table Container */}
      <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-slate-100">
        <div className="px-8 py-6 flex justify-between items-center bg-slate-50/50 border-b border-slate-100">
          <h3 className="font-bold text-lg text-primary">Recent Transactions</h3>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-3 py-1.5 rounded bg-white text-xs font-semibold text-on-surface-variant border border-outline-variant/20 hover:bg-slate-50 transition-colors">
              <span className="material-symbols-outlined text-sm" translate="no">filter_list</span> Filtrar
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded bg-white text-xs font-semibold text-on-surface-variant border border-outline-variant/20 hover:bg-slate-50 transition-colors">
              <span className="material-symbols-outlined text-sm" translate="no">download</span> Exportar CSV
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Movement ID</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Asset Item</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Quantity</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Type</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((tx, idx) => (
                <tr key={tx.id} className={`hover:bg-slate-50 transition-colors ${idx % 2 !== 0 ? 'bg-slate-50/20' : ''}`}>
                  <td className="px-8 py-4 font-mono text-xs text-on-surface-variant">{tx.id}</td>
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center">
                        <span className="material-symbols-outlined text-sm text-primary" translate="no">{tx.icon}</span>
                      </div>
                      <span className="text-sm font-bold text-primary">{tx.item}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-sm font-bold">
                    <span className={tx.quantity > 0 ? 'text-primary' : 'text-error'}>
                      {tx.quantity > 0 ? '+' : ''}{tx.quantity}
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-sm uppercase ${
                      tx.type === 'Inbound' ? 'bg-primary-fixed text-primary' : 'bg-secondary-container text-secondary'
                    }`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-xs text-on-surface-variant text-right">{tx.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-6 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
          <p className="text-xs text-on-surface-variant">Showing {transactions.length} items</p>
          <div className="flex gap-2">
            <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 text-slate-400 hover:bg-white transition-colors"><span className="material-symbols-outlined text-sm" translate="no">chevron_left</span></button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-primary text-white text-xs font-bold shadow-sm">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 text-slate-600 hover:bg-white transition-colors"><span className="material-symbols-outlined text-sm" translate="no">chevron_right</span></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Movements;
