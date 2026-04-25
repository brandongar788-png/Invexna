import React, { useState } from 'react';
import { mockProducts } from '../data/mockData';

const Inventory = () => {
  const [filter, setFilter] = useState('All');

  return (
    <div className="p-8 max-w-[1600px] mx-auto animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Registro de Inventario</h2>
          <p className="text-slate-500 font-medium mt-1 text-sm">Seguimiento en tiempo real de activos arquitectónicos en todos los nodos.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container-low px-4 py-2.5 rounded-xl text-primary text-sm font-semibold flex items-center gap-2 hover:bg-surface-container-high transition-colors border-none cursor-pointer">
            <span className="material-symbols-outlined text-sm" translate="no">file_download</span> Exportar CSV
          </button>
          <button className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-primary/90 transition-opacity border-none cursor-pointer shadow-sm shadow-primary/20">
            <span className="material-symbols-outlined text-sm" translate="no">add</span> Add New Item
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex justify-between items-center bg-white p-4 rounded-t-xl border-b border-surface-variant shadow-[0_-4px_6px_-2px_rgba(0,40,142,0.02)]">
        <div className="flex gap-2">
          {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border-none cursor-pointer ${
                filter === f 
                ? 'bg-primary text-white shadow-md shadow-primary/20' 
                : 'bg-transparent text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative group w-72">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm" translate="no">search</span>
          <input 
            type="text" 
            placeholder="Search SKU or Name..." 
            className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none font-medium text-primary placeholder:text-outline/70"
          />
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-b-xl shadow-sm border border-t-0 border-surface-variant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low text-on-surface-variant text-[10px] uppercase font-black tracking-widest border-b border-surface-variant">
              <tr>
                <th className="px-6 py-4">Item Identity</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4 text-right">Available Stock</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {mockProducts
                .filter(p => filter === 'All' ? true : p.status === filter)
                .map((product) => {
                
                const statusStyles = {
                  'In Stock': 'bg-primary-fixed/50 text-on-primary-fixed-variant',
                  'Low Stock': 'bg-[#ffdbce] text-[#802a00]',
                  'Out of Stock': 'bg-error-container text-error'
                };

                return (
                  <tr key={product.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name} 
                          className="w-10 h-10 rounded shadow-sm object-cover border border-slate-100"
                        />
                        <div>
                          <div className="text-sm font-bold text-primary">{product.name}</div>
                          <div className="font-mono text-[11px] text-slate-500 mt-0.5">{product.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-600">{product.category}</td>
                    <td className="px-6 py-4 text-sm text-slate-500 flex items-center gap-1.5 mt-2.5">
                      <span className="material-symbols-outlined text-[14px] text-slate-400" translate="no">location_on</span>
                      {product.warehouse}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="text-base font-black text-primary font-headline tracking-tight">
                        {product.stock.toLocaleString()}
                      </div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{product.unit}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider inline-flex items-center justify-center min-w-[90px] ${statusStyles[product.status]}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-primary transition-colors bg-transparent border-none cursor-pointer opacity-0 group-hover:opacity-100 p-1">
                        <span className="material-symbols-outlined text-lg" translate="no">edit</span>
                      </button>
                      <button className="text-slate-400 hover:text-primary transition-colors bg-transparent border-none cursor-pointer opacity-0 group-hover:opacity-100 p-1 ml-2">
                        <span className="material-symbols-outlined text-lg" translate="no">history</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-surface-variant flex justify-between items-center bg-slate-50/50">
          <div className="text-xs font-semibold text-slate-500">
            Showing {mockProducts.filter(p => filter === 'All' ? true : p.status === filter).length} items
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 rounded-md text-xs font-bold text-slate-400 bg-white border border-slate-200 cursor-not-allowed">Previous</button>
            <button className="px-3 py-1.5 rounded-md text-xs font-bold text-primary bg-white border border-slate-200 hover:border-primary/50 transition-colors cursor-pointer">Next</button>
          </div>
        </div>
      </div>
    
    </div>
  );
};

export default Inventory;
