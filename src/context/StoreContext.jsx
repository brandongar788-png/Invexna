/**
 * StoreContext.jsx
 * Global state manager for multi-tenant SaaS platform.
 * Handles: authentication, active store, products, sales, theme injection.
 */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  DEMO_USERS, INITIAL_STORES, INITIAL_PRODUCTS, INITIAL_SALES,
  LS_KEYS, loadFromLS, saveToLS,
} from '../data/storeData';

// ─────────────────────────────────────────────────────────────────────────────
const StoreContext = createContext(null);

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};

// ─────────────────────────────────────────────────────────────────────────────
export const StoreProvider = ({ children }) => {
  // ── Auth ──────────────────────────────────────────────────────────────────
  const [currentUser, setCurrentUser] = useState(() =>
    loadFromLS(LS_KEYS.CURRENT_USER, null)
  );

  // ── Stores & data ─────────────────────────────────────────────────────────
  const [stores, setStores] = useState(() =>
    loadFromLS(LS_KEYS.STORES, INITIAL_STORES)
  );
  const [products, setProducts] = useState(() =>
    loadFromLS(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [sales, setSales] = useState(() =>
    loadFromLS(LS_KEYS.SALES, INITIAL_SALES)
  );

  // ── Derived: active store ─────────────────────────────────────────────────
  const activeStore = currentUser
    ? stores.find((s) => s.id === currentUser.storeId) ?? stores[0]
    : null;

  const storeProducts = activeStore ? (products[activeStore.id] ?? []) : [];
  const storeSales    = activeStore ? (sales[activeStore.id] ?? []) : [];

  // ── CSS theme injection ───────────────────────────────────────────────────
  useEffect(() => {
    if (!activeStore) return;
    const root = document.documentElement;
    root.style.setProperty('--store-primary', activeStore.primaryColor);
    root.style.setProperty('--store-accent',  activeStore.accentColor);

    if (activeStore.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [activeStore]);

  // ── Persist on change ─────────────────────────────────────────────────────
  useEffect(() => { saveToLS(LS_KEYS.STORES,   stores);   }, [stores]);
  useEffect(() => { saveToLS(LS_KEYS.PRODUCTS, products); }, [products]);
  useEffect(() => { saveToLS(LS_KEYS.SALES,    sales);    }, [sales]);
  useEffect(() => { saveToLS(LS_KEYS.CURRENT_USER, currentUser); }, [currentUser]);

  // ── Auth actions ──────────────────────────────────────────────────────────
  const login = useCallback((email, password) => {
    const user = DEMO_USERS.find(
      (u) => u.email === email && u.password === password
    );
    if (!user) return { success: false, error: 'Credenciales incorrectas.' };
    setCurrentUser(user);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem(LS_KEYS.CURRENT_USER);
    // Remove CSS variables
    document.documentElement.style.removeProperty('--store-primary');
    document.documentElement.style.removeProperty('--store-accent');
    document.documentElement.classList.remove('dark');
  }, []);

  // ── Store configuration ───────────────────────────────────────────────────
  const updateStore = useCallback((storeId, updates) => {
    setStores((prev) =>
      prev.map((s) => (s.id === storeId ? { ...s, ...updates } : s))
    );
  }, []);

  const toggleModule = useCallback((storeId, moduleName) => {
    setStores((prev) =>
      prev.map((s) =>
        s.id === storeId
          ? { ...s, modules: { ...s.modules, [moduleName]: !s.modules[moduleName] } }
          : s
      )
    );
  }, []);

  // ── Product CRUD ──────────────────────────────────────────────────────────
  const addProduct = useCallback((storeId, product) => {
    const newProduct = {
      ...product,
      id: `p-${Date.now()}`,
      sku: product.sku || `SKU-${Date.now()}`,
      status: product.stock > 5 ? 'active' : product.stock > 0 ? 'low_stock' : 'out_of_stock',
    };
    setProducts((prev) => ({
      ...prev,
      [storeId]: [...(prev[storeId] ?? []), newProduct],
    }));
    return newProduct;
  }, []);

  const updateProduct = useCallback((storeId, productId, updates) => {
    setProducts((prev) => ({
      ...prev,
      [storeId]: (prev[storeId] ?? []).map((p) =>
        p.id === productId
          ? {
              ...p,
              ...updates,
              status: updates.stock > 5 ? 'active' : updates.stock > 0 ? 'low_stock' : 'out_of_stock',
            }
          : p
      ),
    }));
  }, []);

  const deleteProduct = useCallback((storeId, productId) => {
    setProducts((prev) => ({
      ...prev,
      [storeId]: (prev[storeId] ?? []).filter((p) => p.id !== productId),
    }));
  }, []);

  // ── Sale registration ─────────────────────────────────────────────────────
  const registerSale = useCallback((storeId, saleData) => {
    const newSale = {
      ...saleData,
      id: `s-${Date.now()}`,
      orderId: `#${storeId.slice(-3).toUpperCase()}-${Math.floor(Math.random() * 9000 + 1000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'completed',
    };
    setSales((prev) => ({
      ...prev,
      [storeId]: [newSale, ...(prev[storeId] ?? [])],
    }));
    // Update product stock
    if (saleData.productId) {
      updateProduct(storeId, saleData.productId, {
        stock: Math.max(0, (storeProducts.find(p => p.id === saleData.productId)?.stock ?? 0) - (saleData.qty ?? 1)),
      });
    }
    return newSale;
  }, [storeProducts, updateProduct]);

  // ── Role permissions ──────────────────────────────────────────────────────
  const can = useCallback((action) => {
    if (!currentUser) return false;
    const role = currentUser.role;
    const permissions = {
      admin:    ['view_dashboard','manage_products','view_sales','register_sale','view_reports','manage_settings','manage_users'],
      employee: ['view_dashboard','manage_products','view_sales','register_sale','view_reports'],
      cashier:  ['view_dashboard','register_sale','view_sales'],
    };
    return (permissions[role] ?? []).includes(action);
  }, [currentUser]);

  // ─────────────────────────────────────────────────────────────────────────
  const value = {
    // Auth
    currentUser,
    login,
    logout,
    can,
    // Stores
    stores,
    activeStore,
    updateStore,
    toggleModule,
    // Products
    products,
    storeProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    // Sales
    sales,
    storeSales,
    registerSale,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export default StoreContext;
