import React from 'react';

const ProductDetail = () => {
  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Header Section */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-on-surface-variant mb-2">
            <span className="text-xs font-semibold tracking-widest uppercase">SKU: IND-PMP-500-AC</span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface">Industrial Pump AC-500</h2>
          <p className="text-on-surface-variant mt-1 max-w-2xl">High-performance hydraulic displacement unit for large-scale manufacturing infrastructure.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-highest text-on-surface border border-outline-variant/20 rounded-md font-semibold text-sm hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined text-lg" translate="no">edit</span>
            Editar
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-md font-semibold text-sm hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-lg" translate="no">add_box</span>
            Ajustar Stock
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Product Visual & Specs (Left Column) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Hero Image Card */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-slate-100">
            <div className="aspect-[16/9] w-full bg-slate-100 relative group">
              <img 
                alt="Industrial Pump" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAS3pMUYHAosGkfBU84KsHQWd4tncl98sIvl1HVxbEdwkeJFoG1AW-xHsXEUUlJXkcDtE9RWOzPIRbdBykVxlG0E7nypPGtP69EaqXDoPPyABBKPk9qbsarR_hdOkmeNcyJedV25WxXyMUTJxqmE3wFEdax1yhsNSpmnLi1u0cnamDEep6dDqWUeXbnB7htE6vmNGzh934XirT1rz0fOdsv5XCQ5NE_m_sgLqhruJ7W12Mgu0fHTktxeF8x6AW1CFjwdPSKx0z2uojs" 
              />
            </div>
          </div>

          {/* Specifications Bento Block */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Especificaciones Técnicas</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                  <span className="text-sm text-on-surface-variant">Flujo</span>
                  <span className="text-sm font-bold">500 L/min</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                  <span className="text-sm text-on-surface-variant">Temp. Operación</span>
                  <span className="text-sm font-bold">-20°C a +85°C</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">Material</span>
                  <span className="text-sm font-bold">Acero Reforzado</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Dashboard de Stock</h3>
              <div className="space-y-2">
                <span className="text-3xl font-black text-on-surface">142</span>
                <p className="text-sm text-on-surface-variant">Unidades totales disponibles en 3 centros regionales.</p>
                <div className="mt-4 pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <span className="material-symbols-outlined text-lg" translate="no">trending_up</span>
                    <span className="text-sm">+12% Velocidad vs Mes Pasado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Warehouse Allocation (Right Column) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-6">Distribución por Almacén</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-slate-50 flex items-center justify-between border-l-4 border-primary">
                <div>
                  <p className="text-sm font-bold text-on-surface">Central Hub (HUB-01)</p>
                  <p className="text-xs text-on-surface-variant">Chicago, IL</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold">84</p>
                  <span className="text-[10px] uppercase font-bold text-primary px-2 py-0.5 bg-primary-fixed rounded">En Stock</span>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 flex items-center justify-between border-l-4 border-error">
                <div>
                  <p className="text-sm font-bold text-on-surface">West Logistics (HUB-02)</p>
                  <p className="text-xs text-on-surface-variant">San Jose, CA</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold">12</p>
                  <span className="text-[10px] uppercase font-bold text-error px-2 py-0.5 bg-error-container rounded">Stock Bajo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
