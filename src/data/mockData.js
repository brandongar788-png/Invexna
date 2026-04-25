/**
 * Mock data for development and testing.
 * Replace with real API calls once the backend is connected.
 */

// ---------------------------------------------------------------------------
// Architectural inventory items
// ---------------------------------------------------------------------------
export const mockProducts = [
  {
    id: '1',
    sku: '#ST-2091-AB',
    name: 'Portland Grey Limestone',
    category: 'Masonry',
    warehouse: 'London Hub A',
    stock: 1240,
    unit: 'm²',
    status: 'In Stock',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjWrnGYdSFHXhaBsPUXvBVlS8hAeIk5yiOXS9JecUmkJK-6aDg2m93cn7DCrC-FAgz0fBdGICsaP0-v__BlJ1WGol-92P87mjNxvTCP-kcbiGFwGDUpHeUsNzEYOPw2gzLbSMFeK7hRfUmHlQY5VxXlyz697k1aGp3MtNoAKHRr5aqNKg76VRv3uKkUyYS4zI_VtNBwiuRmUOAJbrQPeYvJnyy-p7MZs9pVArrLbFGsBK5GaYZjfPT7e4QHfsdRGNm4XlM8foJNM0',
  },
  {
    id: '2',
    sku: '#WD-8821-FK',
    name: 'Reclaimed Oak Planks',
    category: 'Flooring',
    warehouse: 'Berlin West',
    stock: 45,
    unit: 'm²',
    status: 'Low Stock',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9IfwMDy4MZ9BaJpT9ssAm0Z4MtdKfe4Q-d_pR5Ozg7b3SHMU7YHObyaWlzi5JtKdaSpGjvPqvd5v7eoiztiGNRRNbbPJY490psQiUs-UAzMpcMnxTArMdmw5pshCL7i_wV6gPYnQhnWGazEk00nTHzqciQ29PvFazRVtoSbdr1qyqbU9SvPF6wZMbiJ9s8Y9anqyJ0zk6IrKrLWigH_vf3l-jyhYQRJMVC0jxSNqvKywvU1tY-sFtrJVCshF0fiFrPYogWCV5OV4',
  },
  {
    id: '3',
    sku: '#IR-4402-ZZ',
    name: 'HEB 300 Steel Beams',
    category: 'Structural',
    warehouse: 'NYC Central',
    stock: 0,
    unit: 'units',
    status: 'Out of Stock',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDv7sUxk-eLFijWykQKID8xxxc65oLxEXT0d2sKALbbp9WvI5DWRYptgVBUyPQP3V4_WvA2GcYDN4jp8jyVA9sfWskLCawHYtgp9ml2zN_tGzBx0ROkdHoRymKj-3IB3-xaRLzG3SEnUp2rEUtORM_Sgczli93eDebYwoW25YVR0iE25-_NWgH62uRVATfMuRRJFazo7LuXIgrcMHEnm5PqjB-k0GzFwEoHEkWVTvfJ_aAneI8J2SMZ_1MACAwl5I9A6QR-5rM92vA',
  },
  {
    id: '4',
    sku: '#GL-1193-MC',
    name: 'Triple Glazed Panes',
    category: 'Façade',
    warehouse: 'Berlin West',
    stock: 560,
    unit: 'units',
    status: 'In Stock',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD88P9a5Bhukb1lRxjZoCDMGz3BuLFmcEluNIK7rYxbNJZ_BczuvaFAnTElr1CBd7412AL9gtLx3GEYzqD2bsPKFg3t7HqcXyyHWRhs4hU6u1vionECmOzaAOX5xTLVMPbT6GAoQAR4sF24mva3SyPcAwKcjNa_v-yCYa3e6HMENdJ6p5yI-4dpcj4aqQXDJHgEdI9KBe0ozC9j6h80tHsqgr0R6GdPr9uBxaaOxTWRnIJyRpb6X47wZbBMQrD4ciU5mYrrmBwBS7k',
  },
  {
    id: '5',
    sku: '#BR-3329-XY',
    name: 'Classic Red Facing Brick',
    category: 'Masonry',
    warehouse: 'London Hub A',
    stock: 8400,
    unit: 'units',
    status: 'In Stock',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxkzphGXM95JIz1KukYWHJFrdGp85wDpG7i7dRB9dqn2O5XaDZTr_mGKaPgBbb95Sv8bzDiMZ0xJ3FM4w7p9N0lxYvJ1Y7365_OooADhP0US4DZzxQe6-ZdjRx3-XvVfxGj9Nnr8oYwlyHF3SHgs77reKnusvFV-8wTE_dqHKzWcFg3_DcuTfbRMv22PkE-VY5BB1S9Ko-wZQlTxUt5kaecKQ3GzRrnaneAzC-zg1WoXpV3MmH2IndmNrBpYkfK7N66p3qM6X6WM8',
  },
];

// ---------------------------------------------------------------------------
// KPI summary numbers for the Dashboard
// ---------------------------------------------------------------------------
export const dashboardKPIs = {
  totalStock: 14282,
  lowStockAlerts: 24,
  monthlyOutbound: 8910,
  inboundToday: 1402,
};

// ---------------------------------------------------------------------------
// Critical replenishment items displayed in the Dashboard table
// ---------------------------------------------------------------------------
export const criticalItems = [
  { id: 'c1', sku: 'TB-400-LRG', name: 'Titanium Beam 400',    icon: 'square_foot', remaining: 12,  threshold: 50,  status: 'Critical' },
  { id: 'c2', sku: 'CP-XL-992',  name: 'Composite Panel XL',   icon: 'layers',      remaining: 142, threshold: 200, status: 'Restock'  },
  { id: 'c3', sku: 'CAB-002-S',  name: 'Concrete Anchor Bolt', icon: 'foundation',  remaining: 85,  threshold: 500, status: 'Urgent'   },
];

// ---------------------------------------------------------------------------
// Live activity feed for the Dashboard sidebar
// ---------------------------------------------------------------------------
export const activityFeed = [
  { id: 'a1', time: '14:22', location: 'Warehouse A', color: 'bg-primary',           message: 'Alex Sterling processed <strong>Titanium Beam</strong> shipment (#MOV-882)' },
  { id: 'a2', time: '12:10', location: 'Gate 4',      color: 'bg-teal-400',          message: 'Outbound dispatch completed for <strong>Project Zenith</strong>' },
  { id: 'a3', time: '09:45', location: 'System',      color: 'bg-tertiary-container', message: '<span class="text-error font-bold">Alert:</span> Inventory threshold breached for item SKU:CP-XL-992' },
  { id: 'a4', time: '08:00', location: 'Warehouse B', color: 'bg-primary',           message: 'Inventory sync complete. 14,282 items verified across 4 locations.' },
];

// ---------------------------------------------------------------------------
// Weekly bar-chart data (inbound vs outbound)
// ---------------------------------------------------------------------------
export const weeklyMovements = [
  { day: 'MON', inbound: 60, outbound: 40 },
  { day: 'TUE', inbound: 75, outbound: 55 },
  { day: 'WED', inbound: 90, outbound: 70 },
  { day: 'THU', inbound: 65, outbound: 85 },
  { day: 'FRI', inbound: 80, outbound: 45 },
  { day: 'SAT', inbound: 40, outbound: 30 },
  { day: 'SUN', inbound: 35, outbound: 20 },
];
