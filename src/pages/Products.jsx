/**
 * Products.jsx — Full CRUD product management page.
 */
import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import Modal from '../components/ui/Modal';
import ProductForm from '../components/ui/ProductForm';

const StatusBadge = ({ status }) => {
  const cfg = {
    active:       { label: 'Activo',     bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400' },
    low_stock:    { label: 'Bajo Stock', bg: 'bg-amber-50 dark:bg-amber-900/20',     text: 'text-amber-700 dark:text-amber-400' },
    out_of_stock: { label: 'Sin Stock',  bg: 'bg-red-50 dark:bg-red-900/20',         text: 'text-red-700 dark:text-red-400' },
  };
  const s = cfg[status] ?? cfg.active;
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wide ${s.bg} ${s.text}`}>
      {s.label}
    </span>
  );
};

const Products = () => {
  const { activeStore, storeProducts, addProduct, updateProduct, deleteProduct, can } = useStore();

  const [viewMode, setViewMode]     = useState('grid');
  const [search,   setSearch]       = useState('');
  const [filter,   setFilter]       = useState('all');
  const [modalOpen, setModalOpen]   = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const storePrimary = activeStore?.primaryColor ?? '#6366f1';

  const categories = useMemo(() => {
    const cats = [...new Set(storeProducts.map((p) => p.category))];
    return ['all', ...cats];
  }, [storeProducts]);

  const filtered = useMemo(() => {
    return storeProducts.filter((p) => {
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku?.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === 'all' || p.category === filter;
      return matchSearch && matchFilter;
    });
  }, [storeProducts, search, filter]);

  const handleSave = (data) => {
    if (editProduct) {
      updateProduct(activeStore.id, editProduct.id, data);
    } else {
      addProduct(activeStore.id, data);
    }
    setModalOpen(false);
    setEditProduct(null);
  };

  const handleEdit = (product) => {
    setEditProduct(product);
    setModalOpen(true);
  };

  const handleDelete = (product) => {
    setDeleteConfirm(product);
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      deleteProduct(activeStore.id, deleteConfirm.id);
      setDeleteConfirm(null);
    }
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Gestión de Productos</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {storeProducts.length} productos · {storeProducts.filter((p) => p.status === 'active').length} activos
          </p>
        </div>
        {can('manage_products') && (
          <button
            onClick={() => { setEditProduct(null); setModalOpen(true); }}
            className="px-6 py-2.5 rounded-xl text-white text-sm font-bold flex items-center gap-2 border-none cursor-pointer hover:opacity-90 transition-all shadow-lg"
            style={{ background: `linear-gradient(135deg, ${storePrimary}, ${activeStore?.accentColor})`, boxShadow: `0 4px 14px ${storePrimary}40` }}
          >
            <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px' }}>add</span>
            Agregar Producto
          </button>
        )}
      </div>

      {/* Filters bar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {/* Search */}
        <div className="flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 gap-2 flex-1 min-w-[200px] max-w-xs shadow-sm">
          <span className="material-symbols-outlined text-slate-400" translate="no" style={{ fontSize: '18px' }}>search</span>
          <input
            className="bg-transparent border-none outline-none text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 flex-1"
            placeholder="Buscar producto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category filter pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                filter === cat
                  ? 'text-white border-transparent'
                  : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
              style={filter === cat ? { background: storePrimary, borderColor: storePrimary } : {}}
            >
              {cat === 'all' ? 'Todos' : cat}
            </button>
          ))}
        </div>

        {/* View toggle */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1 ml-auto">
          {[{ mode: 'grid', icon: 'grid_view' }, { mode: 'list', icon: 'view_list' }].map(({ mode, icon }) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`p-2 rounded-lg border-none cursor-pointer transition-all ${
                viewMode === mode
                  ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white'
                  : 'bg-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              <span className="material-symbols-outlined" translate="no" style={{ fontSize: '18px' }}>{icon}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-slate-300 dark:text-slate-600" translate="no" style={{ fontSize: '36px' }}>inventory_2</span>
          </div>
          <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-1">Sin productos</h3>
          <p className="text-sm text-slate-400 dark:text-slate-500 mb-5">
            {search ? 'No se encontraron resultados.' : 'Comienza agregando tu primer producto.'}
          </p>
          {can('manage_products') && !search && (
            <button
              onClick={() => { setEditProduct(null); setModalOpen(true); }}
              className="px-5 py-2.5 rounded-xl text-white text-sm font-bold border-none cursor-pointer hover:opacity-90"
              style={{ background: storePrimary }}
            >
              + Agregar Producto
            </button>
          )}
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-slate-300" translate="no" style={{ fontSize: '40px' }}>image</span>
                  </div>
                )}
                <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {can('manage_products') && (
                    <>
                      <button
                        onClick={() => handleEdit(product)}
                        className="w-8 h-8 bg-white/90 backdrop-blur rounded-lg flex items-center justify-center shadow cursor-pointer border-none hover:bg-white transition-colors"
                      >
                        <span className="material-symbols-outlined text-slate-600" translate="no" style={{ fontSize: '16px' }}>edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(product)}
                        className="w-8 h-8 bg-red-500/90 backdrop-blur rounded-lg flex items-center justify-center shadow cursor-pointer border-none hover:bg-red-500 transition-colors"
                      >
                        <span className="material-symbols-outlined text-white" translate="no" style={{ fontSize: '16px' }}>delete</span>
                      </button>
                    </>
                  )}
                </div>
                <div className="absolute top-3 left-3">
                  <StatusBadge status={product.status} />
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">{product.category}</p>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 leading-snug">{product.name}</h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-2 mb-3">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-black text-slate-900 dark:text-white">${product.price.toFixed(2)}</span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold">{product.stock} uds.</span>
                </div>
                {product.sku && (
                  <p className="text-[10px] font-mono text-slate-300 dark:text-slate-700 mt-1">{product.sku}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && filtered.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500">
              <tr>
                <th className="px-6 py-4">Producto</th>
                <th className="px-6 py-4">SKU</th>
                <th className="px-6 py-4">Categoría</th>
                <th className="px-6 py-4 text-center">Stock</th>
                <th className="px-6 py-4 text-right">Precio</th>
                <th className="px-6 py-4 text-center">Estado</th>
                {can('manage_products') && <th className="px-6 py-4 text-right">Acciones</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {product.image
                        ? <img src={product.image} alt={product.name} className="w-10 h-10 rounded-xl object-cover flex-shrink-0" />
                        : <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                            <span className="material-symbols-outlined text-slate-400" translate="no" style={{ fontSize: '18px' }}>inventory_2</span>
                          </div>
                      }
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{product.name}</p>
                        <p className="text-[11px] text-slate-400 line-clamp-1 max-w-xs">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-[11px] text-slate-400">{product.sku}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{product.category}</td>
                  <td className="px-6 py-4 text-center text-sm font-bold text-slate-700 dark:text-slate-300">{product.stock}</td>
                  <td className="px-6 py-4 text-right text-sm font-bold text-slate-900 dark:text-white">${product.price.toFixed(2)}</td>
                  <td className="px-6 py-4 text-center"><StatusBadge status={product.status} /></td>
                  {can('manage_products') && (
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => handleEdit(product)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 border-none bg-transparent cursor-pointer transition-colors">
                          <span className="material-symbols-outlined" translate="no" style={{ fontSize: '16px' }}>edit</span>
                        </button>
                        <button onClick={() => handleDelete(product)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-600 dark:hover:text-red-400 border-none bg-transparent cursor-pointer transition-colors">
                          <span className="material-symbols-outlined" translate="no" style={{ fontSize: '16px' }}>delete</span>
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditProduct(null); }}
        title={editProduct ? 'Editar Producto' : 'Nuevo Producto'}
        size="lg"
      >
        <ProductForm
          initial={editProduct ?? {}}
          businessType={activeStore?.businessType}
          onSave={handleSave}
          onCancel={() => { setModalOpen(false); setEditProduct(null); }}
        />
      </Modal>

      {/* Delete confirm Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Eliminar Producto"
        size="sm"
      >
        <div className="text-center">
          <div className="w-14 h-14 bg-red-50 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-red-500" translate="no" style={{ fontSize: '28px' }}>delete</span>
          </div>
          <p className="text-slate-700 dark:text-slate-300 mb-1 font-semibold">¿Eliminar "{deleteConfirm?.name}"?</p>
          <p className="text-sm text-slate-400 dark:text-slate-500 mb-6">Esta acción no se puede deshacer.</p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 bg-transparent cursor-pointer transition-colors">Cancelar</button>
            <button onClick={confirmDelete} className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold border-none cursor-pointer transition-colors">Eliminar</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Products;
