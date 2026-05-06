import { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import { features } from '../data/features';

export default function Features({ mode }) {
  const items = features[mode];
  const isStock = mode === 'stockflow';
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const accentColor = isStock ? '#0089D0' : '#FF9800';
  const accentLight = isStock ? '#00A8FF' : '#FFB74D';

  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-14 lg:mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase mb-5"
            style={{
              background: `${accentColor}10`,
              color: accentColor,
              border: `1px solid ${accentColor}15`,
            }}
          >
            All Features
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 mb-3 tracking-tight">
            {isStock ? 'Complete Inventory Toolkit' : 'Full Restaurant Operations Suite'}
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
            {isStock
              ? 'Every tool you need to run efficient inventory operations across your entire supply chain.'
              : 'End-to-end restaurant management from floor to kitchen to back office.'}
          </p>
        </AnimatedSection>

        {/* Desktop/Tablet Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((feature, i) => {
            const Icon = Icons[feature.icon];
            const isHovered = hoveredIndex === i;

            return (
              <AnimatedSection key={`${mode}-${i}`} delay={i * 30}>
                <div
                  className="group relative h-full p-6 rounded-2xl bg-white border border-slate-100 transition-all duration-400 cursor-pointer overflow-hidden"
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{
                    boxShadow: isHovered ? `0 20px 40px -12px ${accentColor}15` : 'none',
                    borderColor: isHovered ? `${accentColor}25` : undefined,
                    transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                  }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[40px] transition-opacity duration-500"
                    style={{
                      background: accentColor,
                      opacity: isHovered ? 0.06 : 0,
                    }}
                  />

                  <div className="relative z-10">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                      style={{
                        background: isHovered ? `${accentColor}12` : 'rgba(0,0,0,0.03)',
                        border: isHovered ? `1px solid ${accentColor}20` : '1px solid transparent',
                      }}
                    >
                      {Icon && (
                        <Icon
                          className="w-5 h-5 transition-colors duration-300"
                          style={{ color: isHovered ? accentColor : '#94a3b8' }}
                        />
                      )}
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm mb-2">{feature.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Mobile Accordion */}
        <div className="sm:hidden space-y-2">
          {items.map((feature, i) => {
            const Icon = Icons[feature.icon];
            const isExpanded = expandedIndex === i;

            return (
              <AnimatedSection key={`${mode}-mobile-${i}`} delay={i * 20}>
                <div className="rounded-xl bg-white border border-slate-100 overflow-hidden">
                  <button
                    onClick={() => setExpandedIndex(isExpanded ? null : i)}
                    className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: isExpanded ? `${accentColor}12` : 'rgba(0,0,0,0.03)',
                        border: isExpanded ? `1px solid ${accentColor}20` : '1px solid transparent',
                      }}
                    >
                      {Icon && (
                        <Icon
                          className="w-4 h-4"
                          style={{ color: isExpanded ? accentColor : '#94a3b8' }}
                        />
                      )}
                    </div>
                    <h4 className={`font-bold text-sm flex-1 ${isExpanded ? 'text-slate-800' : 'text-slate-600'}`}>
                      {feature.title}
                    </h4>
                    <Icons.ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-300 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs text-slate-400 leading-relaxed px-4 pb-4 pl-16">
                          {feature.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
