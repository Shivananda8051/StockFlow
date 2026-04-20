// Real feature data for inventory management and restaurant POS systems

export const features = {
  stockflow: [
    { icon: 'Scan', title: 'Smart QR/Barcode Scanning', desc: 'Scan 1D/2D barcodes and QR codes using any smartphone camera. Supports EAN-13, UPC-A, Code 128, and custom SKU formats for instant stock lookup.' },
    { icon: 'Package', title: 'Real-Time Stock Tracking', desc: 'Monitor inventory levels across all locations in real time. Automatic low-stock alerts trigger at custom reorder points to prevent stockouts.' },
    { icon: 'ShoppingCart', title: 'Purchase Order Management', desc: 'Generate, send, and track purchase orders to suppliers. Auto-update inventory upon GRN (Goods Receipt Note) confirmation with variance tracking.' },
    { icon: 'Users', title: 'Supplier Relationship Hub', desc: 'Manage vendor profiles, payment terms, lead times, and performance scores. Compare supplier pricing history for better procurement decisions.' },
    { icon: 'Building2', title: 'Multi-Warehouse Control', desc: 'Manage stock across unlimited warehouses and retail locations. Inter-branch stock transfers with full audit trail and approval workflows.' },
    { icon: 'Receipt', title: 'GST-Compliant Invoicing', desc: 'Generate professional invoices with automatic CGST, SGST, and IGST calculations. E-way bill integration and GSTR-1 export ready.' },
    { icon: 'BarChart3', title: 'Sales & Profit Analytics', desc: 'Track revenue, gross margins, stock turnover ratios, and dead stock analysis. Visual dashboards with daily, weekly, and monthly trend comparisons.' },
    { icon: 'RefreshCcw', title: 'Returns & Replacements', desc: 'Process customer returns with automatic stock re-entry. Track defective items, manage replacement workflows, and monitor return rate metrics.' },
    { icon: 'ShieldCheck', title: 'Batch & Expiry Tracking', desc: 'Track items by batch number, manufacturing date, and expiry date. FIFO/FEFO picking suggestions to minimize wastage and ensure freshness.' },
    { icon: 'Wallet', title: 'Credit Ledger & Payments', desc: 'Complete accounts receivable and payable tracking. Customer credit limits, payment reminders, and outstanding balance reports for cash flow control.' },
    { icon: 'Star', title: 'Customer Loyalty Engine', desc: 'Automated points-based rewards program. Customers earn points on purchases, redeemable for discounts. Track lifetime value and purchase frequency.' },
    { icon: 'UserPlus', title: 'Role-Based Staff Access', desc: 'Granular permissions for billing staff, warehouse managers, and accountants. Activity logs track every action with timestamp and user attribution.' },
  ],
  happytable: [
    { icon: 'LayoutDashboard', title: 'Live Restaurant Dashboard', desc: 'Real-time view of table occupancy, active orders, kitchen load, and revenue. Hourly performance graphs and peak-hour identification at a glance.' },
    { icon: 'Terminal', title: 'Touch POS Billing', desc: 'High-speed touch-optimized billing for dine-in, takeaway, and delivery. Split bills, apply discounts, manage tips, and process multiple payment modes.' },
    { icon: 'QrCode', title: 'QR Table Ordering', desc: 'Guests scan table QR codes to browse the digital menu, place orders, and pay directly from their phones. Reduces wait time and frees up floor staff.' },
    { icon: 'Monitor', title: 'Kitchen Display System', desc: 'Real-time order queue on kitchen screens with color-coded priority and prep timers. Auto-routing to specific stations (grill, bar, dessert) based on item category.' },
    { icon: 'Smartphone', title: 'Waiter Order Pad', desc: 'Dedicated mobile interface for floor staff to take orders tableside. Real-time sync with POS and kitchen. Table status, item modifiers, and special requests supported.' },
    { icon: 'UtensilsCrossed', title: 'Menu Engineering', desc: 'Categorize menu items by profitability and popularity using the BCG matrix. Identify stars, puzzles, plowhorses, and dogs to optimize your menu for maximum revenue.' },
    { icon: 'Truck', title: 'Online Order Aggregation', desc: 'Unified dashboard for Swiggy, Zomato, and direct website orders. Auto-accept, print KOTs, and track delivery status without switching between multiple tablets.' },
    { icon: 'CalendarCheck', title: 'Table Reservations', desc: 'Accept and manage advance table bookings with time-slot management. Automatic SMS/WhatsApp confirmations and reminders to reduce no-shows by up to 40%.' },
    { icon: 'ShoppingCart', title: 'Kitchen Inventory & Recipes', desc: 'Auto-deduct ingredients from pantry stock on every sale. Recipe-level costing shows exact food cost per dish. Low-stock alerts for kitchen staples.' },
    { icon: 'BarChart3', title: 'Dining Analytics & Reports', desc: 'Track table turnover rates, average order value, bestselling dishes, and peak hours. Staff performance reports and customer visit frequency analysis.' },
    { icon: 'Star', title: 'Diner Loyalty Program', desc: 'Reward repeat customers with visit-based or spend-based loyalty points. Birthday offers, happy hour deals, and automated win-back campaigns for lapsed diners.' },
    { icon: 'Headphones', title: '24/7 Priority Support', desc: 'Dedicated support team available round the clock for restaurant emergencies. Average response time under 2 minutes during peak dining hours.' },
  ],
};

export const featureBarItems = {
  stockflow: [
    { badge: 'REAL-TIME', icon: 'Package', title: 'Live Stock Levels', desc: 'Track every SKU across all locations' },
    { badge: 'UNLIMITED', icon: 'Building2', title: 'Multi-Location Sync', desc: 'Unlimited warehouses and branches' },
    { badge: 'SMART', icon: 'Scan', title: 'Barcode Scanning', desc: '1D, 2D, and QR code support' },
    { badge: 'COMPLIANT', icon: 'FileText', title: 'GST Invoicing', desc: 'CGST, SGST, IGST auto-calculated' },
  ],
  happytable: [
    { badge: 'LIVE', icon: 'LayoutDashboard', title: 'Floor Management', desc: 'Real-time table occupancy view' },
    { badge: 'FAST', icon: 'Terminal', title: 'Touch POS Billing', desc: 'Under 3-second checkout speed' },
    { badge: 'DIGITAL', icon: 'QrCode', title: 'QR Ordering', desc: 'Scan, order, and pay from table' },
    { badge: 'KITCHEN', icon: 'Monitor', title: 'KDS Integration', desc: 'Auto-route orders to stations' },
  ],
};

export const pricingPlans = [
  {
    name: 'STARTER',
    price: '999',
    period: 'per month',
    desc: 'Perfect for single-location small businesses getting started with digital inventory or POS.',
    features: [
      '1 Business Location',
      'Up to 5 Staff Accounts',
      '1,000 SKU / Menu Items',
      'Basic Sales Reports',
      'QR/Barcode Scanning',
      'Email Support (Business Hours)',
      'Mobile App Access',
    ],
    highlighted: false,
    cta: 'Start Free Trial',
  },
  {
    name: 'PROFESSIONAL',
    price: '1,999',
    period: 'per month',
    desc: 'For growing businesses that need multi-location control and advanced analytics.',
    features: [
      'Up to 5 Locations',
      'Up to 20 Staff Accounts',
      'Unlimited SKU / Menu Items',
      'Advanced Analytics Dashboard',
      'Kitchen Display System',
      'Online Order Aggregation',
      'Priority Phone & Chat Support',
      'Custom Loyalty Program',
      'API Access',
    ],
    highlighted: true,
    badge: 'MOST POPULAR',
    cta: 'Start Free Trial',
  },
  {
    name: 'ENTERPRISE',
    price: '3,999',
    period: 'per month',
    desc: 'For chains and franchises needing centralized control with white-label options.',
    features: [
      'Unlimited Locations',
      'Unlimited Staff Accounts',
      'White-Label Customer App',
      'Dedicated Account Manager',
      'Custom Integrations & Webhooks',
      'Multi-Currency & Multi-Tax',
      'SLA-Backed 24/7 Support',
      'On-Site Training & Setup',
      'Custom Report Builder',
    ],
    highlighted: false,
    cta: 'Contact Sales',
  },
];

export const stats = [
  { value: 10000, suffix: '+', label: 'Active Businesses', desc: 'across India trust our platform' },
  { value: 5, suffix: 'Cr+', label: 'Monthly Transactions', desc: 'processed seamlessly every month' },
  { value: 99.9, suffix: '%', label: 'Uptime Guarantee', desc: 'with enterprise-grade infrastructure' },
  { value: 2, suffix: 'min', label: 'Avg. Response Time', desc: 'for support during peak hours' },
];

export const testimonials = [
  {
    text: 'We were managing 3 retail stores on spreadsheets. StockFlow automated our purchase orders and reduced stockouts by 73% in the first quarter. The multi-warehouse transfer feature alone saved us 15 hours per week.',
    name: 'Rajesh Mehta',
    role: 'Owner, Mehta Electronics',
    location: 'Mumbai',
    initials: 'RM',
    bg: 'bg-blue-500',
    rating: 5,
  },
  {
    text: 'HappyTable transformed our restaurant operations. The QR ordering system cut our wait times in half, and the kitchen display eliminated handwritten KOTs entirely. Our table turnover improved by 35% within two months.',
    name: 'Priya Sharma',
    role: 'Manager, Spice Garden Restaurant',
    location: 'Bengaluru',
    initials: 'PS',
    bg: 'bg-purple-500',
    rating: 5,
  },
  {
    text: 'The GST invoicing feature is incredibly accurate. We no longer worry about tax calculation errors during audits. The batch and expiry tracking for our pharmacy inventory has been a compliance lifesaver.',
    name: 'Dr. Arun Patel',
    role: 'Director, HealthPlus Pharmacy Chain',
    location: 'Ahmedabad',
    initials: 'AP',
    bg: 'bg-emerald-500',
    rating: 5,
  },
  {
    text: 'We run a cloud kitchen with 4 brands on Swiggy and Zomato. The online order aggregation brings all orders to one screen. Kitchen display routes orders to the right station automatically. Game changer for multi-brand operations.',
    name: 'Sneha Reddy',
    role: 'Founder, CloudBite Kitchens',
    location: 'Hyderabad',
    initials: 'SR',
    bg: 'bg-pink-500',
    rating: 5,
  },
];

export const whyUsCards = {
  stockflow: [
    {
      title: 'Built for Indian SMEs',
      desc: 'GST-compliant from day one. Supports CGST, SGST, IGST, HSN codes, and e-way bills out of the box. Designed for how Indian businesses actually operate.',
      icon: 'IndianRupee',
      size: 'large',
    },
    {
      title: 'Works Offline',
      desc: 'Uninterrupted billing and stock updates even without internet. Auto-syncs when connectivity is restored.',
      icon: 'WifiOff',
      size: 'small',
    },
    {
      title: 'Setup in Minutes',
      desc: 'Import your existing stock via Excel upload. No complex migration needed. Most businesses go live within a single day.',
      icon: 'Zap',
      size: 'small',
    },
    {
      title: 'Bank-Grade Security',
      desc: '256-bit AES encryption, daily automated backups, and role-based access control. Your business data is protected with enterprise-level security infrastructure.',
      icon: 'Shield',
      size: 'large',
    },
  ],
  happytable: [
    {
      title: 'Designed for Speed',
      desc: 'Sub-3-second billing speed. Touch-optimized interface built for the controlled chaos of a busy restaurant kitchen. Every tap counts during rush hour.',
      icon: 'Zap',
      size: 'large',
    },
    {
      title: 'Works Offline',
      desc: 'Restaurant billing continues uninterrupted during internet outages. Orders sync to cloud when connectivity is restored.',
      icon: 'WifiOff',
      size: 'small',
    },
    {
      title: 'Easy Staff Training',
      desc: 'Intuitive interface means new waitstaff can start taking orders within 15 minutes of onboarding. No technical expertise needed.',
      icon: 'GraduationCap',
      size: 'small',
    },
    {
      title: 'Aggregator Integrated',
      desc: 'Direct integration with Swiggy, Zomato, and other delivery platforms. Auto-accept orders, print KOTs, and manage delivery without switching apps.',
      icon: 'Globe',
      size: 'large',
    },
  ],
};

export const solutionTabs = {
  stockflow: [
    {
      id: 'inventory',
      title: 'Inventory Control',
      icon: 'Package',
      headline: 'Complete Visibility Over Every Item',
      desc: 'Track stock levels, movements, and valuations across all locations in real time. Set reorder points, monitor dead stock, and get AI-powered demand forecasting to maintain optimal inventory levels.',
      highlights: ['Real-time stock levels', 'Auto reorder alerts', 'Dead stock identification', 'FIFO/FEFO picking'],
    },
    {
      id: 'billing',
      title: 'Billing & Invoicing',
      icon: 'Receipt',
      headline: 'Professional Invoicing in Seconds',
      desc: 'Create GST-compliant invoices, quotations, delivery challans, and credit notes. Automatic tax calculation with HSN code mapping. Bulk invoice generation for wholesale orders.',
      highlights: ['GST auto-calculation', 'Multi-format documents', 'Payment tracking', 'Bulk invoicing'],
    },
    {
      id: 'procurement',
      title: 'Smart Procurement',
      icon: 'ShoppingCart',
      headline: 'Never Run Out of Stock Again',
      desc: 'Automated purchase order generation based on reorder points and sales velocity. Compare supplier quotes, track order fulfillment, and manage goods receipt with variance detection.',
      highlights: ['Auto PO generation', 'Supplier comparison', 'GRN management', 'Variance tracking'],
    },
    {
      id: 'analytics',
      title: 'Business Intelligence',
      icon: 'BarChart3',
      headline: 'Data-Driven Growth Decisions',
      desc: 'Visual dashboards showing sales trends, profit margins, stock turnover, and cash flow. Custom report builder with scheduled email delivery. Export to Excel for detailed analysis.',
      highlights: ['Revenue dashboards', 'Margin analysis', 'Trend forecasting', 'Scheduled reports'],
    },
  ],
  happytable: [
    {
      id: 'floor',
      title: 'Floor Management',
      icon: 'LayoutDashboard',
      headline: 'Your Entire Floor at a Glance',
      desc: 'Visual table layout showing real-time occupancy, order status, and time elapsed since seating. Drag-and-drop table configuration. Color-coded status indicators for instant situational awareness.',
      highlights: ['Visual table map', 'Real-time occupancy', 'Wait time tracking', 'Table merging/splitting'],
    },
    {
      id: 'ordering',
      title: 'Order Management',
      icon: 'UtensilsCrossed',
      headline: 'From Table to Kitchen in Seconds',
      desc: 'Waiter pad, QR self-ordering, and POS terminal all feeding into one unified order pipeline. Support for modifiers, special instructions, course-based firing, and combo deals.',
      highlights: ['Multi-channel orders', 'Item modifiers', 'Course firing', 'Combo management'],
    },
    {
      id: 'kitchen',
      title: 'Kitchen Operations',
      icon: 'Monitor',
      headline: 'Streamlined Kitchen Workflow',
      desc: 'Kitchen Display System with auto-routing to specialized stations. Prep timers, order prioritization, and real-time communication between floor and kitchen. Reduce food prep time by up to 25%.',
      highlights: ['Station routing', 'Prep timers', 'Priority queuing', 'Floor-kitchen sync'],
    },
    {
      id: 'analytics',
      title: 'Restaurant Analytics',
      icon: 'BarChart3',
      headline: 'Insights That Grow Revenue',
      desc: 'Menu engineering matrix to identify your most and least profitable dishes. Track table turnover, average check size, server performance, and peak hours. Daily P&L reports with food cost breakdowns.',
      highlights: ['Menu engineering', 'Table turnover rate', 'Food cost tracking', 'Staff performance'],
    },
  ],
};

export const heroFlowSteps = {
  stockflow: [
    { icon: 'Truck', label: 'Supplier', desc: 'Vendor sends goods' },
    { icon: 'ClipboardCheck', label: 'Purchase Order', desc: 'Verified & matched' },
    { icon: 'PackageCheck', label: 'Stock Received', desc: 'GRN confirmed' },
    { icon: 'Building2', label: 'Warehouse', desc: 'Organized & tracked' },
    { icon: 'ShoppingBag', label: 'Sale', desc: 'Auto stock deduction' },
    { icon: 'TrendingUp', label: 'Analytics', desc: 'Insights & reports' },
  ],
  happytable: [
    { icon: 'Users', label: 'Guest Arrives', desc: 'Walk-in or reserved' },
    { icon: 'Armchair', label: 'Seat & Menu', desc: 'Table assigned' },
    { icon: 'Smartphone', label: 'Place Order', desc: 'QR, waiter, or POS' },
    { icon: 'ChefHat', label: 'Kitchen Prep', desc: 'KDS routes order' },
    { icon: 'UtensilsCrossed', label: 'Serve', desc: 'Fresh to table' },
    { icon: 'CreditCard', label: 'Bill & Pay', desc: 'Split, tip, receipt' },
  ],
};
