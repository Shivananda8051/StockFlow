import * as Icons from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { features } from '../data/features';

export default function Features({ mode }) {
  const items = features[mode];
  const isStock = mode === 'stockflow';

  return (
    <section id="features" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-14 lg:mb-16">
          <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase mb-4 ${
            isStock ? 'bg-blue-50 text-brand-blue' : 'bg-orange-50 text-brand-saffron'
          }`}>
            {isStock ? 'Inventory Suite' : 'Restaurant Suite'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 mb-3 tracking-tight">
            {isStock ? 'StockFlow Operations Hub' : 'HappyTable Dining Suite'}
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
            Scalable features designed for operational excellence.
          </p>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((feature, i) => {
            const Icon = Icons[feature.icon];
            return (
              <AnimatedSection key={`${mode}-${i}`} delay={i * 40}>
                <div className="group h-full p-5 lg:p-6 rounded-xl bg-white border border-slate-100 hover:shadow-lg hover:shadow-slate-100 hover:border-slate-200 transition-all duration-300 hover:-translate-y-0.5">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${
                    isStock ? 'bg-blue-50 text-brand-blue' : 'bg-orange-50 text-brand-saffron'
                  }`}>
                    {Icon && <Icon className="w-5 h-5" />}
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm mb-1.5">{feature.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{feature.desc}</p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
