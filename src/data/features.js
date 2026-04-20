export const features = {
  stockflow: [
    { icon: 'Scan', title: 'Smart QR/Barcode', desc: 'Full support for 1D/2D barcodes and modern QR catalogs.' },
    { icon: 'Receipt', title: 'Billing & Quotes', desc: 'Generate professional quotations and invoices in seconds.' },
    { icon: 'BookOpen', title: 'Smart Catalog', desc: 'Organize thousands of SKUs with categorization and tagging.' },
    { icon: 'ShoppingCart', title: 'Purchase Orders', desc: 'Auto-update inventory upon PO fulfillment from suppliers.' },
    { icon: 'Users', title: 'CRM & Suppliers', desc: 'Deep management of your vendor relationships and customer base.' },
    { icon: 'Star', title: 'Loyalty Points', desc: 'Automated rewards to drive repeated sales and customer growth.' },
    { icon: 'BarChart3', title: 'Sales Analytics', desc: 'Data-driven insights for stock turnover and profit margins.' },
    { icon: 'RefreshCcw', title: 'Returns & Replacements', desc: 'Build trust with frictionless return and replacement workflows.' },
    { icon: 'ShieldCheck', title: 'Warranty Tracking', desc: 'Manage item warranties and track coverage periods automatically.' },
    { icon: 'Wallet', title: 'Credit Ledger', desc: 'Complete tracking of debts, credits, and financial balances.' },
    { icon: 'PieChart', title: 'Expense Tracking', desc: 'Detailed monthly expense management for easy audits.' },
    { icon: 'UserPlus', title: 'Staff Onboarding', desc: 'Quickly onboard or offboard team members with granular roles.' },
  ],
  happytable: [
    { icon: 'LayoutDashboard', title: 'Complete Dashboard', desc: "Real-time overview of your restaurant's hourly performance." },
    { icon: 'Terminal', title: 'POS Billing', desc: 'High-speed billing optimized for busy kitchen environments.' },
    { icon: 'QrCode', title: 'Table QR System', desc: 'Digital table management with direct QR scanning support.' },
    { icon: 'UtensilsCrossed', title: 'Customer Direct Order', desc: 'Allow customers to scan, order, and pay directly from their tables.' },
    { icon: 'Monitor', title: 'Kitchen Display (KDS)', desc: 'Real-time meal prep tracking for faster kitchen turn-around.' },
    { icon: 'Smartphone', title: 'Waiter Screen', desc: 'Dedicated mobile sync for captains and floor staff.' },
    { icon: 'ShoppingCart', title: 'Purchase Orders', desc: 'Auto-update pantry inventory from food suppliers.' },
    { icon: 'Star', title: 'Loyalty Rewards', desc: 'Incentivize diners with automated meal-based loyalty points.' },
    { icon: 'BarChart3', title: 'Dining Analytics', desc: 'Track table turnover rates and bestselling menu items.' },
    { icon: 'PieChart', title: 'Daily Expenses', desc: 'Track ingredient costs and daily operational outgoings.' },
    { icon: 'UserPlus', title: 'Staff Permissions', desc: 'Specific roles for Waiters, Chefs, and Managers.' },
    { icon: 'Headphones', title: '24/7 Service Support', desc: 'Emergency support for your busiest dining hours.' },
  ],
};

export const featureBarItems = {
  stockflow: [
    { badge: 'OPTIMIZED', icon: 'Package', title: 'Unlimited Stock SKU' },
    { badge: 'UNLIMITED', icon: 'Users', title: 'Supplier & Multi-Vendor' },
    { badge: 'CLOUD', icon: 'FileText', title: 'Automated PO Invoices' },
    { badge: 'LOCALIZED', icon: 'MapPin', title: 'Multi-Location Control' },
  ],
  happytable: [
    { badge: 'REAL-TIME', icon: 'LayoutDashboard', title: 'Live Dashboard' },
    { badge: 'FAST', icon: 'Terminal', title: 'POS Billing System' },
    { badge: 'SMART', icon: 'QrCode', title: 'QR Table Ordering' },
    { badge: 'KITCHEN', icon: 'Monitor', title: 'Kitchen Display' },
  ],
};

export const pricingPlans = [
  {
    name: 'STARTER',
    price: '999',
    features: ['5 Staff Member Seats', 'Basic Mobile App Access', '24/7 Email Support'],
    highlighted: false,
  },
  {
    name: 'PROFESSIONAL',
    price: '1199',
    features: ['20 Staff Member Seats', 'Advanced Analytics', 'Dedicated Manager'],
    highlighted: true,
    badge: 'BEST VALUE',
  },
  {
    name: 'ENTERPRISE',
    price: '1499',
    features: ['Unlimited Staff Seats', 'White-Label Customer App', 'Multi-Country Sync'],
    highlighted: false,
  },
];
