import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ChevronDown, Package, UtensilsCrossed, BarChart3, Receipt, Monitor, Scan, LayoutDashboard, ShoppingCart } from 'lucide-react';

const products = {
  stockflow: [
    { icon: Package, name: 'Inventory Control', desc: 'Real-time stock across locations' },
    { icon: Scan, name: 'Barcode Scanning', desc: 'QR and barcode support' },
    { icon: Receipt, name: 'GST Invoicing', desc: 'Tax-compliant billing' },
    { icon: BarChart3, name: 'Analytics', desc: 'Sales and profit insights' },
  ],
  happytable: [
    { icon: LayoutDashboard, name: 'Floor Management', desc: 'Live table occupancy view' },
    { icon: Monitor, name: 'Kitchen Display', desc: 'Order routing and timers' },
    { icon: UtensilsCrossed, name: 'Menu Engineering', desc: 'Optimize profitability' },
    { icon: ShoppingCart, name: 'Online Orders', desc: 'Swiggy & Zomato integration' },
  ],
};

export default function Navbar({ mode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 20);
      setProgress(h > 0 ? (y / h) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const close = () => setProductsOpen(false);
    if (productsOpen) {
      document.addEventListener('click', close);
      return () => document.removeEventListener('click', close);
    }
  }, [productsOpen]);

  const isStock = mode === 'stockflow';
  const currentProducts = products[mode];

  return (
    <>
      {/* Progress bar */}
      <div
        className="fixed top-0 left-0 h-[2px] z-[200] transition-all duration-75"
        style={{
          width: `${progress}%`,
          background: isStock
            ? 'linear-gradient(90deg, #0089D0, #00A8FF)'
            : 'linear-gradient(90deg, #FF9800, #FFB74D)',
        }}
      />

      <nav className={`fixed w-full z-[100] transition-all duration-500 ${
        scrolled
          ? 'bg-brand-dark/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.3)] border-b border-white/5'
          : 'bg-transparent'
      }`}>
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex justify-between items-center h-[90px] lg:h-[100px]">

            {/* Logo */}
            <a href="#" className="flex items-center gap-3.5 shrink-0">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white text-[12px] font-black tracking-tight transition-all duration-500 shadow-lg ${
                isStock ? 'bg-brand-blue shadow-brand-blue/25' : 'bg-brand-saffron shadow-brand-saffron/25'
              }`}>
                MIT
              </div>
              <span className="font-display font-extrabold text-[26px] lg:text-[28px] tracking-tight text-white">
                {isStock ? 'StockFlow' : 'HappyTable'}
                <span className={isStock ? 'text-brand-blue-light' : 'text-brand-saffron-light'}>.</span>
              </span>
            </a>

            {/* Center: Nav links */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Products dropdown */}
              <div className="relative">
                <button
                  onClick={(e) => { e.stopPropagation(); setProductsOpen(!productsOpen); }}
                  className="flex items-center gap-1.5 px-5 py-3 text-[18px] font-medium text-slate-200 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                >
                  Products <ChevronDown className={`w-4.5 h-4.5 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown */}
                <div className={`absolute top-full left-0 mt-3 w-[340px] rounded-xl bg-brand-dark-2 border border-white/10 shadow-2xl shadow-black/40 transition-all duration-200 ${
                  productsOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
                }`} onClick={e => e.stopPropagation()}>
                  <div className="p-2.5">
                    {currentProducts.map((item, i) => (
                      <a key={i} href="#features" className="flex items-start gap-3.5 p-3.5 rounded-lg hover:bg-white/5 transition-all group">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          isStock ? 'bg-brand-blue/15 text-brand-blue-light' : 'bg-brand-saffron/15 text-brand-saffron-light'
                        }`}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-[15px] font-semibold text-white">{item.name}</div>
                          <div className="text-[13px] text-slate-400">{item.desc}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {['Features', 'Pricing', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="px-5 py-3 text-[18px] font-medium text-slate-200 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
              <button className={`hidden sm:flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-[17px] font-bold text-white transition-all hover:shadow-xl ${
                isStock
                  ? 'bg-brand-blue hover:bg-brand-blue-light hover:shadow-brand-blue/25'
                  : 'bg-brand-saffron hover:bg-brand-saffron-light hover:shadow-brand-saffron/25'
              }`}>
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
              <button
                className="lg:hidden p-2.5 rounded-lg text-slate-300 hover:bg-white/5 transition"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-6 sm:px-8 pb-6 pt-3 space-y-1 border-t border-white/5 bg-brand-dark/95 backdrop-blur-xl">
            {['Products', 'Features', 'Pricing', 'Contact'].map((item) => (
              <a
                key={item}
                href={item === 'Products' ? '#features' : `#${item.toLowerCase()}`}
                className="block px-4 py-3.5 text-[16px] font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="pt-4">
              <button className={`w-full py-3.5 rounded-xl font-bold text-[15px] text-white ${
                isStock ? 'bg-brand-blue' : 'bg-brand-saffron'
              }`}>
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
