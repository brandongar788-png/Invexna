import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Sales from './pages/Sales';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Login from './pages/Login';

const App = () => {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes — auth guard is inside AppLayout */}
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="productos"  element={<Products />} />
            <Route path="ventas"     element={<Sales />} />
            <Route path="reportes"   element={<Reports />} />
            <Route path="envios"     element={<ShippingPlaceholder />} />
            <Route path="config"     element={<Settings />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
};

const ShippingPlaceholder = () => (
  <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-center">
    <div className="w-20 h-20 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-5">
      <span className="material-symbols-outlined text-indigo-400" translate="no" style={{ fontSize: '36px' }}>local_shipping</span>
    </div>
    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Módulo de Envíos</h2>
    <p className="text-slate-500 dark:text-slate-400 max-w-sm text-sm">
      Este módulo estará disponible próximamente. Podrás gestionar todos tus envíos y rastreo desde aquí.
    </p>
  </div>
);

export default App;
