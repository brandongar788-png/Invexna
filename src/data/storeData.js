/**
 * storeData.js
 * Multi-tenant SaaS mock data — simulates a real backend.
 * All mutations are persisted to localStorage.
 */

// ─────────────────────────────────────────────────────────────────────────────
// STORES
// ─────────────────────────────────────────────────────────────────────────────
export const INITIAL_STORES = [
  {
    id: 'store-001',
    name: 'TechZone Store',
    logo: null,
    businessType: 'technology',
    primaryColor: '#6366f1',
    accentColor: '#8b5cf6',
    theme: 'dark',
    tagline: 'Your premium electronics hub',
    currency: 'USD',
    modules: {
      inventory: true,
      sales: true,
      reports: true,
      shipping: false,
    },
    stats: {
      totalRevenue: 148320,
      totalSales: 342,
      totalProducts: 47,
      lowStockAlerts: 5,
      revenueGrowth: 12.4,
      salesGrowth: 8.2,
    },
  },
  {
    id: 'store-002',
    name: 'La Boutique',
    logo: null,
    businessType: 'fashion',
    primaryColor: '#ec4899',
    accentColor: '#f43f5e',
    theme: 'light',
    tagline: 'Fashion forward, always',
    currency: 'USD',
    modules: {
      inventory: true,
      sales: true,
      reports: true,
      shipping: true,
    },
    stats: {
      totalRevenue: 89450,
      totalSales: 521,
      totalProducts: 134,
      lowStockAlerts: 12,
      revenueGrowth: 18.7,
      salesGrowth: 22.1,
    },
  },
  {
    id: 'store-003',
    name: 'Sabor & Co.',
    logo: null,
    businessType: 'food',
    primaryColor: '#f59e0b',
    accentColor: '#ef4444',
    theme: 'light',
    tagline: 'Delicious flavors, delivered',
    currency: 'USD',
    modules: {
      inventory: true,
      sales: true,
      reports: false,
      shipping: true,
    },
    stats: {
      totalRevenue: 34200,
      totalSales: 1204,
      totalProducts: 28,
      lowStockAlerts: 3,
      revenueGrowth: 5.1,
      salesGrowth: 9.3,
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// USERS
// ─────────────────────────────────────────────────────────────────────────────
export const DEMO_USERS = [
  {
    id: 'u-001',
    name: 'Alex Sterling',
    email: 'admin@techzone.com',
    password: 'admin123',
    role: 'admin',
    storeId: 'store-001',
    avatar: 'AS',
    avatarColor: '#6366f1',
  },
  {
    id: 'u-002',
    name: 'María López',
    email: 'empleado@techzone.com',
    password: 'emp123',
    role: 'employee',
    storeId: 'store-001',
    avatar: 'ML',
    avatarColor: '#6366f1',
  },
  {
    id: 'u-003',
    name: 'Sophie Marceau',
    email: 'admin@laboutique.com',
    password: 'admin123',
    role: 'admin',
    storeId: 'store-002',
    avatar: 'SM',
    avatarColor: '#ec4899',
  },
  {
    id: 'u-004',
    name: 'Carlos Ruiz',
    email: 'cajero@laboutique.com',
    password: 'caja123',
    role: 'cashier',
    storeId: 'store-002',
    avatar: 'CR',
    avatarColor: '#ec4899',
  },
  {
    id: 'u-005',
    name: 'Chef Fernando',
    email: 'admin@sabor.com',
    password: 'admin123',
    role: 'admin',
    storeId: 'store-003',
    avatar: 'CF',
    avatarColor: '#f59e0b',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCTS (per store)
// ─────────────────────────────────────────────────────────────────────────────
export const INITIAL_PRODUCTS = {
  'store-001': [
    {
      id: 'p-t-001', name: 'MacBook Pro 14"', price: 1999.99, category: 'Laptops',
      description: 'Apple M3 chip, 16GB RAM, 512GB SSD. Professional-grade performance.', stock: 15,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80',
      sku: 'MBP-14-M3', status: 'active',
    },
    {
      id: 'p-t-002', name: 'Sony WH-1000XM5', price: 349.99, category: 'Audio',
      description: 'Industry-leading noise canceling headphones with 30-hour battery life.', stock: 8,
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80',
      sku: 'SNY-WH-XM5', status: 'active',
    },
    {
      id: 'p-t-003', name: 'Samsung 4K Monitor 27"', price: 549.99, category: 'Monitors',
      description: 'IPS panel, 144Hz, HDR600. Perfect for professionals and gamers.', stock: 3,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80',
      sku: 'SAM-MON-27', status: 'low_stock',
    },
    {
      id: 'p-t-004', name: 'Logitech MX Master 3', price: 99.99, category: 'Peripherals',
      description: 'Advanced wireless mouse with ultra-fast scrolling and app-specific customization.', stock: 22,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80',
      sku: 'LOG-MX3', status: 'active',
    },
    {
      id: 'p-t-005', name: 'iPad Pro 12.9"', price: 1099.99, category: 'Tablets',
      description: 'M2 chip, Liquid Retina XDR display, Thunderbolt connectivity.', stock: 0,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80',
      sku: 'APL-IPAD-12', status: 'out_of_stock',
    },
  ],
  'store-002': [
    {
      id: 'p-f-001', name: 'Silk Evening Dress', price: 289.99, category: 'Dresses',
      description: 'Elegant silk evening dress with adjustable straps. Available in multiple colors.', stock: 18,
      image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&q=80',
      sku: 'BTQ-DRS-001', status: 'active',
    },
    {
      id: 'p-f-002', name: 'Cashmere Coat', price: 459.99, category: 'Outerwear',
      description: 'Luxurious cashmere blend coat. Classic silhouette for any occasion.', stock: 7,
      image: 'https://images.unsplash.com/photo-1544923408-75c5cef46f14?w=400&q=80',
      sku: 'BTQ-COT-002', status: 'active',
    },
    {
      id: 'p-f-003', name: 'Designer Handbag', price: 599.99, category: 'Accessories',
      description: 'Handcrafted Italian leather handbag with gold-tone hardware.', stock: 4,
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80',
      sku: 'BTQ-HBG-003', status: 'low_stock',
    },
  ],
  'store-003': [
    {
      id: 'p-s-001', name: 'Artisan Coffee Blend', price: 24.99, category: 'Beverages',
      description: 'Premium single-origin Ethiopian coffee, medium roast. 500g bag.', stock: 45,
      image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&q=80',
      sku: 'SAB-COF-001', status: 'active',
    },
    {
      id: 'p-s-002', name: 'Organic Olive Oil', price: 18.99, category: 'Pantry',
      description: 'Cold-pressed extra virgin olive oil from Spain. 500ml bottle.', stock: 2,
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80',
      sku: 'SAB-OIL-002', status: 'low_stock',
    },
    {
      id: 'p-s-003', name: 'Gourmet Pasta Set', price: 32.99, category: 'Pantry',
      description: 'Curated selection of 6 artisanal pasta varieties from Tuscany.', stock: 20,
      image: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400&q=80',
      sku: 'SAB-PST-003', status: 'active',
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// SALES (per store)
// ─────────────────────────────────────────────────────────────────────────────
export const INITIAL_SALES = {
  'store-001': [
    { id: 's-001', orderId: '#TZ-8821', product: 'MacBook Pro 14"', customer: 'John Carter', amount: 1999.99, date: '2026-04-22', status: 'completed', qty: 1 },
    { id: 's-002', orderId: '#TZ-8820', product: 'Sony WH-1000XM5', customer: 'Lisa Chen', amount: 349.99, date: '2026-04-22', status: 'completed', qty: 1 },
    { id: 's-003', orderId: '#TZ-8819', product: 'Logitech MX Master 3', customer: 'Marco Polo', amount: 199.98, date: '2026-04-21', status: 'completed', qty: 2 },
    { id: 's-004', orderId: '#TZ-8818', product: 'Samsung 4K Monitor', customer: 'Sarah Kim', amount: 549.99, date: '2026-04-21', status: 'pending', qty: 1 },
    { id: 's-005', orderId: '#TZ-8817', product: 'iPad Pro 12.9"', customer: 'David Müller', amount: 1099.99, date: '2026-04-20', status: 'refunded', qty: 1 },
  ],
  'store-002': [
    { id: 's-101', orderId: '#BQ-4401', product: 'Silk Evening Dress', customer: 'Emma Watson', amount: 289.99, date: '2026-04-22', status: 'completed', qty: 1 },
    { id: 's-102', orderId: '#BQ-4400', product: 'Cashmere Coat', customer: 'Olivia Palermo', amount: 919.98, date: '2026-04-21', status: 'completed', qty: 2 },
    { id: 's-103', orderId: '#BQ-4399', product: 'Designer Handbag', customer: 'Bella Hadid', amount: 599.99, date: '2026-04-20', status: 'shipped', qty: 1 },
  ],
  'store-003': [
    { id: 's-201', orderId: '#SB-1102', product: 'Artisan Coffee Blend', customer: 'James Miller', amount: 49.98, date: '2026-04-22', status: 'completed', qty: 2 },
    { id: 's-202', orderId: '#SB-1101', product: 'Gourmet Pasta Set', customer: 'Rosa García', amount: 65.98, date: '2026-04-22', status: 'completed', qty: 2 },
    { id: 's-203', orderId: '#SB-1100', product: 'Organic Olive Oil', customer: 'Pierre Dupont', amount: 18.99, date: '2026-04-21', status: 'completed', qty: 1 },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Weekly chart data (per store)
// ─────────────────────────────────────────────────────────────────────────────
export const WEEKLY_REVENUE = {
  'store-001': [
    { day: 'LUN', revenue: 4200, sales: 12 },
    { day: 'MAR', revenue: 6800, sales: 18 },
    { day: 'MIÉ', revenue: 5100, sales: 14 },
    { day: 'JUE', revenue: 9200, sales: 24 },
    { day: 'VIE', revenue: 7600, sales: 21 },
    { day: 'SÁB', revenue: 11400, sales: 31 },
    { day: 'DOM', revenue: 3200, sales: 8 },
  ],
  'store-002': [
    { day: 'LUN', revenue: 1800, sales: 8 },
    { day: 'MAR', revenue: 3200, sales: 14 },
    { day: 'MIÉ', revenue: 2700, sales: 11 },
    { day: 'JUE', revenue: 4100, sales: 17 },
    { day: 'VIE', revenue: 5800, sales: 23 },
    { day: 'SÁB', revenue: 8200, sales: 34 },
    { day: 'DOM', revenue: 6100, sales: 26 },
  ],
  'store-003': [
    { day: 'LUN', revenue: 820, sales: 32 },
    { day: 'MAR', revenue: 1100, sales: 44 },
    { day: 'MIÉ', revenue: 940, sales: 38 },
    { day: 'JUE', revenue: 1350, sales: 52 },
    { day: 'VIE', revenue: 1800, sales: 71 },
    { day: 'SÁB', revenue: 2400, sales: 95 },
    { day: 'DOM', revenue: 1650, sales: 66 },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// LocalStorage persistence helpers
// ─────────────────────────────────────────────────────────────────────────────
export const LS_KEYS = {
  STORES: 'invenxa_stores',
  PRODUCTS: 'invenxa_products',
  SALES: 'invenxa_sales',
  CURRENT_USER: 'invenxa_current_user',
};

export function loadFromLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveToLS(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch { /* ignore quota errors */ }
}
