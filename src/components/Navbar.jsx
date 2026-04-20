import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar({ mode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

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

  const isStock = mode === 'stockflow';

  return (
    <>
      {/* Progress bar */}
      <div
        className="fixed top-0 left-0 h-[2px] z-[200] transition-all duration-75"
        style={{
          width: `${progress}%`,
          background: isStock ? '#0089D0' : '#FF9800',
        }}
      />

      <nav className={`fixed w-full z-[100] transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] border-b border-slate-100/80'
          : 'bg-white border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-[60px]">

            {/* Left: Logo */}
            <a href="#" className="flex items-center gap-2 shrink-0">
              <div className={`w-8 h-8 rounded-md flex items-center justify-center text-white text-[9px] font-black tracking-tight transition-colors duration-500 ${
                isStock ? 'bg-brand-blue' : 'bg-brand-saffron'
              }`}>
                MIT
              </div>
              <span className="font-display font-extrabold text-[17px] tracking-tight text-slate-800">
                {isStock ? 'StockFlow' : 'HappyTable'}
                <span className={isStock ? 'text-brand-blue' : 'text-brand-saffron'}>.</span>
              </span>
            </a>

            {/* Center: Nav links */}
            <div className="hidden lg:flex items-center gap-1">
              {['Features', 'Pricing', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="px-3.5 py-1.5 text-[13px] font-medium text-slate-500 hover:text-slate-800 rounded-md hover:bg-slate-50 transition-all"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Right: CTA */}
            <div className="flex items-center gap-2.5">
              <button className="hidden sm:block px-4 py-[7px] rounded-lg text-[13px] font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-all">
                Sign In
              </button>
              <button className={`hidden sm:flex items-center gap-1.5 px-4 py-[7px] rounded-lg text-[13px] font-semibold text-white transition-all hover:opacity-90 ${
                isStock ? 'bg-brand-blue' : 'bg-brand-saffron'
              }`}>
                Get Started <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                className="lg:hidden p-1.5 rounded-md text-slate-500 hover:bg-slate-50 transition"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-4 sm:px-6 lg:px-8 pb-5 pt-1 space-y-0.5 border-t border-slate-100 bg-white">
            {['Features', 'Pricing', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-3 py-2.5 text-[13px] font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="pt-2">
              <button className={`w-full py-2.5 rounded-lg font-semibold text-[13px] text-white ${
                isStock ? 'bg-brand-blue' : 'bg-brand-saffron'
              }`}>
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
