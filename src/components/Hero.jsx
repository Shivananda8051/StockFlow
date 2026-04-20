import { Zap, Play, CheckCircle } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function Hero({ mode, onModeChange }) {
  const isStock = mode === 'stockflow';

  return (
    <header className="relative pt-24 lg:pt-28 pb-8 lg:pb-12 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
      {/* Subtle background circles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-50/60 blur-[100px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-orange-50/50 blur-[80px] -ml-48" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section: text + laptop side by side on desktop */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT — Text Content */}
          <div className="text-center lg:text-left">
            {/* Mode Toggle */}
            <AnimatedSection>
              <div className="inline-flex p-1 rounded-full bg-slate-100 mb-8">
                {['stockflow', 'happytable'].map((m) => (
                  <button
                    key={m}
                    onClick={() => onModeChange(m)}
                    className={`px-5 sm:px-6 py-2 rounded-full font-bold text-xs sm:text-sm transition-all duration-300 ${
                      mode === m
                        ? `text-white shadow-md ${isStock ? 'bg-brand-blue' : 'bg-brand-saffron'}`
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {m === 'stockflow' ? 'StockFlow' : 'HappyTable'}
                  </button>
                ))}
              </div>
            </AnimatedSection>

            {/* Headline */}
            <AnimatedSection delay={80}>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-[3.4rem] font-black leading-[1.1] tracking-tight mb-5">
                <span className="text-slate-800">Unified Dashboard</span>
                <br />
                <span className="text-slate-800">for </span>
                <span className={isStock ? 'gradient-text-blue' : 'gradient-text-saffron'}>
                  {isStock ? 'Real-Time Growth.' : 'Smart Dining.'}
                </span>
              </h1>
            </AnimatedSection>

            {/* Subtitle */}
            <AnimatedSection delay={160}>
              <p className="text-sm sm:text-base lg:text-lg text-slate-500 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
                From deep inventory logistics to front-of-house restaurant operations.
                Manage tasks, staff, and customers in one collaborative loop.
              </p>
            </AnimatedSection>

            {/* CTA Buttons */}
            <AnimatedSection delay={240}>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-6">
                <button className={`group px-7 py-3 rounded-xl font-bold text-sm text-white transition-all hover:shadow-lg flex items-center justify-center gap-2 ${
                  isStock
                    ? 'bg-brand-blue hover:bg-blue-700 hover:shadow-blue-200'
                    : 'bg-brand-saffron hover:bg-orange-600 hover:shadow-orange-200'
                }`}>
                  Launch Dashboard
                  <Zap className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                </button>
                <button className="group px-7 py-3 rounded-xl font-bold text-sm text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  <Play className="w-4 h-4" />
                  Watch Demo
                </button>
              </div>
            </AnimatedSection>

            {/* Trust row */}
            <AnimatedSection delay={320}>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-xs text-slate-400 font-medium">
                {['Free Forever Plan', 'No Credit Card', 'Setup in 5 min'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-brand-emerald" />
                    {t}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* RIGHT — Laptop Mockup */}
          <AnimatedSection delay={200} direction="right">
            <div className="relative max-w-xl mx-auto lg:max-w-none">
              {/* Floating stat cards */}
              <div className="absolute -left-3 sm:-left-6 top-[20%] z-20 animate-float hidden sm:block">
                <div className="bg-white rounded-xl shadow-lg shadow-slate-200/60 border border-slate-100 px-4 py-3">
                  <div className="text-[10px] text-slate-400 font-medium">Revenue</div>
                  <div className="text-lg font-black text-slate-800">+24.5%</div>
                  <div className="text-[10px] font-bold text-brand-emerald">This month</div>
                </div>
              </div>
              <div className="absolute -right-2 sm:-right-4 bottom-[25%] z-20 animate-float-delayed hidden sm:block">
                <div className="bg-white rounded-xl shadow-lg shadow-slate-200/60 border border-slate-100 px-4 py-3">
                  <div className="text-[10px] text-slate-400 font-medium">Orders</div>
                  <div className="text-lg font-black text-slate-800">1,247</div>
                  <div className="text-[10px] font-bold text-brand-blue">Today</div>
                </div>
              </div>

              {/* Laptop */}
              <div className="laptop-frame">
                <div className="laptop-screen">
                  {/* Camera dot */}
                  <div className="absolute top-[3px] md:top-[4px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-600/60 z-10" />
                  <div className="laptop-screen-inner">
                    <img
                      src={isStock ? '/images/stockflow_mockup.png' : '/images/happytable_mockup.png'}
                      alt={isStock ? 'StockFlow Dashboard' : 'HappyTable Dashboard'}
                      className="w-full block transition-opacity duration-500"
                    />
                  </div>
                </div>
                <div className="laptop-base" />
                <div className="laptop-base-shadow" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </header>
  );
}
