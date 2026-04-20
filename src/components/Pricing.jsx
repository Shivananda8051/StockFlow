import { Check, Sparkles } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { pricingPlans } from '../data/features';

export default function Pricing({ mode }) {
  const isStock = mode === 'stockflow';

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14 lg:mb-16">
          <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase mb-4 ${
            isStock ? 'bg-blue-50 text-brand-blue' : 'bg-orange-50 text-brand-saffron'
          }`}>
            Pricing
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 mb-3 tracking-tight">
            Simple, Fair Pricing.
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-md mx-auto">
            Transparent plans that grow with your business. No hidden fees.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <div className={`relative h-full flex flex-col p-6 lg:p-8 rounded-2xl transition-all duration-300 ${
                plan.highlighted
                  ? `lg:-translate-y-3 shadow-xl border-2 ${isStock ? 'border-brand-blue/30 shadow-blue-100/50' : 'border-brand-saffron/30 shadow-orange-100/50'} bg-white`
                  : 'bg-slate-50 border border-slate-150 hover:shadow-md hover:border-slate-200'
              }`}>
                {plan.badge && (
                  <div className={`absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full font-bold text-[10px] tracking-wider text-white whitespace-nowrap ${
                    isStock ? 'bg-brand-blue' : 'bg-brand-saffron'
                  }`}>
                    <Sparkles className="w-3 h-3" /> {plan.badge}
                  </div>
                )}

                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                  {plan.name}
                </span>

                <div className="mb-6">
                  <span className="text-3xl sm:text-4xl font-black text-slate-800">
                    <span className="text-lg align-top text-slate-400">&#8377;</span>
                    {plan.price}
                  </span>
                  <span className="text-sm font-semibold text-slate-400">/mo</span>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm font-medium text-slate-600">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isStock ? 'bg-blue-50 text-brand-blue' : 'bg-orange-50 text-brand-saffron'
                      }`}>
                        <Check className="w-3 h-3" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                  plan.highlighted
                    ? `text-white hover:shadow-md ${isStock ? 'bg-brand-blue hover:bg-blue-700' : 'bg-brand-saffron hover:bg-orange-600'}`
                    : 'border border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                }`}>
                  {plan.highlighted ? 'Scale Now' : 'Select Plan'}
                </button>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
