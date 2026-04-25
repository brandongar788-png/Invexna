/**
 * ProductForm.jsx — Add / Edit product form used inside Modal
 */
import React, { useState } from 'react';

const CATEGORIES_BY_TYPE = {
  technology: ['Laptops', 'Phones', 'Audio', 'Monitors', 'Peripherals', 'Tablets', 'Otros'],
  fashion:    ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Accessories', 'Shoes', 'Otros'],
  food:       ['Beverages', 'Pantry', 'Snacks', 'Condiments', 'Fresh', 'Frozen', 'Otros'],
  default:    ['Categoría A', 'Categoría B', 'Categoría C', 'Otros'],
};

const ProductForm = ({ initial = {}, businessType = 'default', onSave, onCancel }) => {
  const categories = CATEGORIES_BY_TYPE[businessType] ?? CATEGORIES_BY_TYPE.default;

  const [form, setForm] = useState({
    name:        initial.name        ?? '',
    price:       initial.price       ?? '',
    description: initial.description ?? '',
    image:       initial.image       ?? '',
    stock:       initial.stock       ?? '',
    sku:         initial.sku         ?? '',
    category:    initial.category    ?? categories[0],
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())         e.name  = 'El nombre es obligatorio.';
    if (!form.price || form.price <= 0) e.price = 'El precio debe ser mayor a 0.';
    if (form.stock === '' || form.stock < 0) e.stock = 'El stock no puede ser negativo.';
    return e;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave({
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock, 10),
    });
  };

  const inputClass = (field) =>
    `w-full bg-slate-50 dark:bg-slate-800 border rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white outline-none transition-all focus:ring-2 focus:ring-[var(--store-primary,#6366f1)]/30 focus:border-[var(--store-primary,#6366f1)] ${
      errors[field]
        ? 'border-red-400 dark:border-red-500'
        : 'border-slate-200 dark:border-slate-700'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {/* Name */}
        <div className="col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Nombre del Producto *</label>
          <input className={inputClass('name')} value={form.name} onChange={handleChange('name')} placeholder="Ej: MacBook Pro 14" />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>

        {/* Price */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Precio *</label>
          <input className={inputClass('price')} type="number" step="0.01" min="0" value={form.price} onChange={handleChange('price')} placeholder="0.00" />
          {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
        </div>

        {/* Stock */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Stock *</label>
          <input className={inputClass('stock')} type="number" min="0" value={form.stock} onChange={handleChange('stock')} placeholder="0" />
          {errors.stock && <p className="text-xs text-red-500 mt-1">{errors.stock}</p>}
        </div>

        {/* SKU */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">SKU</label>
          <input className={inputClass('sku')} value={form.sku} onChange={handleChange('sku')} placeholder="SKU-001" />
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Categoría</label>
          <select className={inputClass('category')} value={form.category} onChange={handleChange('category')}>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Image URL */}
        <div className="col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">URL de Imagen</label>
          <input className={inputClass('image')} value={form.image} onChange={handleChange('image')} placeholder="https://..." />
        </div>

        {/* Description */}
        <div className="col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Descripción</label>
          <textarea className={`${inputClass('description')} resize-none`} rows={3} value={form.description} onChange={handleChange('description')} placeholder="Descripción del producto..." />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer bg-transparent"
        >Cancelar</button>
        <button type="submit"
          className="flex-1 py-2.5 rounded-xl text-white text-sm font-bold transition-opacity hover:opacity-90 cursor-pointer border-none"
          style={{ background: 'var(--store-primary, #6366f1)' }}
        >Guardar Producto</button>
      </div>
    </form>
  );
};

export default ProductForm;
