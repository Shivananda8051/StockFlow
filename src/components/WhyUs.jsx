import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import { whyUsCards } from '../data/features';

export default function WhyUs({ mode }) {
  const isStock = mode === 'stockflow';
  const cards = whyUsCards[mode];
  const accentColor = isStock ? '#0089D0' : '#FF9800';
  const accentLight = isStock ? '#00A8FF' : '#FFB74D';

  return (
    <section className="relative py-20 lg:py-28 bg-slate-50 overflow-hidden">
      {/* Subtle background accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full blur-[200px] opacity-[0.04] transition-colors duration-700"
        style={{ background: accentColor }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-14 lg:mb-18">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase mb-5"
            style={{
              background: `${accentColor}10`,
              color: accentColor,
              border: `1px solid ${accentColor}15`,
            }}
          >
            Why Choose Us
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-slate-800 mb-4 tracking-tight">
            Simplicity Meets{' '}
            <span className={isStock ? 'gradient-text-blue' : 'gradient-text-saffron'}>
              Excellence
            </span>
          </h2>
          <p className="text-base text-slate-500 max-w-xl mx-auto">
            {isStock
              ? 'Purpose-built for Indian SMEs. From kiranas to multi-chain retail, we understand how you operate.'
              : 'From single-outlet cafes to multi-chain restaurants. Designed for the speed and chaos of Indian F&B.'}
          </p>
        </AnimatedSection>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-5"
          >
            {cards.map((card, i) => {
              const Icon = Icons[card.icon];
              const isLarge = card.size === 'large';

              return (
                <AnimatedSection
                  key={`${mode}-${i}`}
                  delay={i * 80}
                  className={isLarge ? 'sm:col-span-2 lg:col-span-4' : 'lg:col-span-2'}
                >
                  <div className="premium-card h-full rounded-2xl p-6 lg:p-8 bg-white border border-slate-100 cursor-pointer group">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                      style={{
                        background: `${accentColor}08`,
                        border: `1px solid ${accentColor}12`,
                      }}
                    >
                      {Icon && <Icon className="w-5.5 h-5.5" style={{ color: accentColor }} />}
                    </div>

                    {/* Text */}
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-800 mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
