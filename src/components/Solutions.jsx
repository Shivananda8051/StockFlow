import { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import { solutionTabs } from '../data/features';

export default function Solutions({ mode }) {
  const isStock = mode === 'stockflow';
  const tabs = solutionTabs[mode];
  const [activeTab, setActiveTab] = useState(0);
  const active = tabs[activeTab];
  const ActiveIcon = Icons[active.icon];
  const accentColor = isStock ? '#0089D0' : '#FF9800';
  const accentLight = isStock ? '#00A8FF' : '#FFB74D';

  return (
    <section id="features" className="relative py-20 lg:py-28 bg-white overflow-hidden">
      {/* Subtle background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[150px] opacity-5" style={{ background: accentColor }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            {isStock ? 'Inventory Suite' : 'Restaurant Suite'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-slate-800 mb-4 tracking-tight">
            {isStock ? 'Everything You Need to ' : 'Run Your Restaurant '}
            <span className={isStock ? 'gradient-text-blue' : 'gradient-text-saffron'}>
              {isStock ? 'Manage Stock' : 'Like a Pro'}
            </span>
          </h2>
          <p className="text-base text-slate-500 max-w-2xl mx-auto">
            {isStock
              ? 'An integrated ecosystem covering procurement, warehousing, billing, and analytics. Every module works together seamlessly.'
              : 'From the moment a guest walks in to when they pay the bill. Every touchpoint is optimized for speed and experience.'}
          </p>
        </AnimatedSection>

        {/* Tabs + Content */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left: Tab navigation */}
          <div className="lg:col-span-4">
            <AnimatedSection>
              <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
                {tabs.map((tab, i) => {
                  const TabIcon = Icons[tab.icon];
                  const isActive = activeTab === i;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(i)}
                      className={`relative flex items-center gap-3 px-5 py-4 rounded-xl text-left transition-all duration-300 flex-shrink-0 lg:flex-shrink lg:w-full ${
                        isActive
                          ? 'bg-white shadow-lg shadow-slate-200/50'
                          : 'hover:bg-slate-50'
                      }`}
                      style={isActive ? { border: `1.5px solid ${accentColor}20` } : { border: '1.5px solid transparent' }}
                    >
                      {/* Active indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="solutionIndicator"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full hidden lg:block"
                          style={{ background: accentColor }}
                          transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                        />
                      )}

                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                        style={{
                          background: isActive ? `${accentColor}12` : 'rgba(0,0,0,0.03)',
                          color: isActive ? accentColor : '#94a3b8',
                        }}
                      >
                        {TabIcon && <TabIcon className="w-5 h-5" />}
                      </div>

                      <div className="hidden lg:block">
                        <div className={`font-bold text-sm transition-colors ${isActive ? 'text-slate-800' : 'text-slate-500'}`}>
                          {tab.title}
                        </div>
                      </div>

                      {/* Mobile: just title */}
                      <span className="lg:hidden text-sm font-semibold whitespace-nowrap" style={{ color: isActive ? accentColor : '#94a3b8' }}>
                        {tab.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Content area */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${mode}-${activeTab}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <div className="rounded-2xl bg-slate-50 border border-slate-100 p-8 lg:p-10">
                  {/* Icon + headline */}
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${accentColor}10`,
                        border: `1.5px solid ${accentColor}15`,
                      }}
                    >
                      {ActiveIcon && <ActiveIcon className="w-6 h-6" style={{ color: accentColor }} />}
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-black text-slate-800 mb-1">
                        {active.headline}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-8">
                    {active.desc}
                  </p>

                  {/* Highlights grid */}
                  <div className="grid sm:grid-cols-2 gap-3">
                    {active.highlights.map((highlight, i) => (
                      <motion.div
                        key={highlight}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-slate-100"
                      >
                        <div
                          className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
                          style={{ background: `${accentColor}12` }}
                        >
                          <Icons.Check className="w-3.5 h-3.5" style={{ color: accentColor }} />
                        </div>
                        <span className="text-sm font-semibold text-slate-700">{highlight}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Learn more */}
                  <div className="mt-8 pt-6 border-t border-slate-200">
                    <a
                      href="#pricing"
                      className="inline-flex items-center gap-2 text-sm font-bold transition-colors"
                      style={{ color: accentColor }}
                    >
                      Explore {active.title}
                      <Icons.ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
