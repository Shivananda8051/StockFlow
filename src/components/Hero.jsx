import { Zap, Play, CheckCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import HeroFlow from './HeroFlow';

export default function Hero({ mode, onModeChange }) {
  const isStock = mode === 'stockflow';

  return (
    <header className="relative min-h-screen flex items-center overflow-hidden bg-brand-dark noise-overlay">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div
          className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full blur-[150px] transition-colors duration-1000"
          style={{ background: isStock ? 'rgba(0,137,208,0.08)' : 'rgba(255,152,0,0.08)' }}
        />
        <div
          className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[130px] transition-colors duration-1000"
          style={{ background: isStock ? 'rgba(0,168,255,0.06)' : 'rgba(255,183,77,0.06)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10 pt-32 lg:pt-36 pb-16 lg:pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">

          {/* LEFT — Text Content */}
          <div className="text-center lg:text-left">
            {/* Mode Toggle */}
            <AnimatedSection>
              <div className="inline-flex p-1 rounded-full bg-white/5 border border-white/10 mb-8">
                {['stockflow', 'happytable'].map((m) => (
                  <button
                    key={m}
                    onClick={() => onModeChange(m)}
                    className={`relative px-6 sm:px-8 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all duration-500 ${
                      mode === m ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {mode === m && (
                      <motion.div
                        layoutId="modeToggle"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: isStock ? 'linear-gradient(135deg, #0089D0, #0066AA)' : 'linear-gradient(135deg, #FF9800, #F57C00)',
                          boxShadow: isStock ? '0 4px 20px rgba(0,137,208,0.3)' : '0 4px 20px rgba(255,152,0,0.3)',
                        }}
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10">{m === 'stockflow' ? 'StockFlow' : 'HappyTable'}</span>
                  </button>
                ))}
              </div>
            </AnimatedSection>

            {/* Headline */}
            <AnimatedSection delay={100}>
              <AnimatePresence mode="wait">
                <motion.h1
                  key={mode}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-black leading-[1.08] tracking-tight mb-7"
                >
                  <span className="text-white">
                    {isStock ? 'All-in-One Software' : 'Complete Restaurant'}
                  </span>
                  <br />
                  <span className="text-white">
                    {isStock ? 'Powering ' : 'Suite for '}
                  </span>
                  <span className={isStock ? 'gradient-text-blue' : 'gradient-text-saffron'}>
                    {isStock ? 'Business' : 'Smart'}
                  </span>
                  <br />
                  <span className={isStock ? 'gradient-text-blue' : 'gradient-text-saffron'}>
                    {isStock ? 'Growth.' : 'Dining.'}
                  </span>
                </motion.h1>
              </AnimatePresence>
            </AnimatedSection>

            {/* Subtitle */}
            <AnimatedSection delay={180}>
              <AnimatePresence mode="wait">
                <motion.p
                  key={mode}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-base sm:text-lg text-slate-400 max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed"
                >
                  {isStock
                    ? 'Stay ahead of the curve with solutions designed for modern inventory challenges. Flexible tools that adapt to your unique business needs.'
                    : 'From table reservation to kitchen display — manage orders, billing, menu engineering, and online delivery from one powerful platform.'}
                </motion.p>
              </AnimatePresence>
            </AnimatedSection>

            {/* CTA Buttons */}
            <AnimatedSection delay={250}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <button className={`group px-9 py-4 rounded-xl font-bold text-[15px] text-white transition-all hover:shadow-xl flex items-center justify-center gap-2.5`}
                style={{
                  background: isStock
                    ? 'linear-gradient(135deg, #0089D0, #0077B6)'
                    : 'linear-gradient(135deg, #FF9800, #E68A00)',
                  boxShadow: isStock ? '0 4px 25px rgba(0,137,208,0.3)' : '0 4px 25px rgba(255,152,0,0.3)',
                }}>
                  Get Started
                  <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <button className="group px-9 py-4 rounded-xl font-bold text-[15px] text-slate-300 border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all flex items-center justify-center gap-2.5">
                  <Play className="w-4.5 h-4.5" />
                  Watch Demo
                </button>
              </div>
            </AnimatedSection>

            {/* Trust row */}
            <AnimatedSection delay={320}>
              <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-slate-500 font-medium">
                {['Free 14-Day Trial', 'No Credit Card Required', 'Setup in 5 Minutes'].map((t) => (
                  <span key={t} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-emerald" />
                    <span className="text-slate-400">{t}</span>
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* RIGHT — Animated Flow Visualization */}
          <AnimatedSection delay={200} direction="right">
            <div className="hidden lg:block">
              <HeroFlow mode={mode} />
            </div>

            {/* Tablet/Mobile: simplified version */}
            <div className="lg:hidden">
              <div className="glass-card rounded-2xl p-6 max-w-md mx-auto">
                <div className="text-center mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: isStock ? '#00A8FF' : '#FFB74D' }}>
                    {isStock ? 'Inventory Workflow' : 'Restaurant Workflow'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {(isStock
                    ? ['Supplier', 'Purchase', 'Receive', 'Store', 'Sell', 'Analyze']
                    : ['Guest', 'Seat', 'Order', 'Cook', 'Serve', 'Bill']
                  ).map((step, i) => (
                    <div key={i} className="text-center p-2">
                      <div
                        className="w-10 h-10 rounded-lg mx-auto mb-1.5 flex items-center justify-center text-sm font-bold"
                        style={{
                          background: `${isStock ? '#0089D0' : '#FF9800'}15`,
                          color: isStock ? '#00A8FF' : '#FFB74D',
                          border: `1px solid ${isStock ? '#0089D0' : '#FF9800'}20`,
                        }}
                      >
                        {i + 1}
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-dark to-transparent" />
    </header>
  );
}
