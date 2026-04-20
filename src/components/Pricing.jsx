import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import { pricingPlans } from '../data/features';

export default function Pricing({ mode }) {
  const isStock = mode === 'stockflow';
  const accentColor = isStock ? '#0089D0' : '#FF9800';
  const accentLight = isStock ? '#00A8FF' : '#FFB74D';

  return (
    <section id="pricing" className="relative py-20 lg:py-28 bg-brand-dark noise-overlay overflow-hidden">
      {/* Background */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full blur-[200px] opacity-8 transition-colors duration-700"
        style={{ background: accentColor }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14 lg:mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase mb-5"
            style={{
              background: `${accentColor}15`,
              color: accentLight,
              border: `1px solid ${accentColor}25`,
            }}
          >
            Pricing
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-white mb-4 tracking-tight">
            Simple, Transparent{' '}
            <span className={isStock ? 'gradient-text-blue' : 'gradient-text-saffron'}>
              Pricing
            </span>
          </h2>
          <p className="text-base text-slate-400 max-w-lg mx-auto">
            Plans that scale with your business. No hidden fees, no surprises. Start free and upgrade when you're ready.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <div
                className={`relative h-full flex flex-col rounded-2xl transition-all duration-500 overflow-hidden ${
                  plan.highlighted
                    ? 'lg:-translate-y-4'
                    : ''
                }`}
                style={{
                  background: plan.highlighted
                    ? `linear-gradient(135deg, ${accentColor}15, rgba(255,255,255,0.05))`
                    : 'rgba(255,255,255,0.03)',
                  border: plan.highlighted
                    ? `1.5px solid ${accentColor}40`
                    : '1px solid rgba(255,255,255,0.06)',
                  boxShadow: plan.highlighted
                    ? `0 20px 60px -15px ${accentColor}25`
                    : 'none',
                }}
              >
                {/* Badge */}
                {plan.badge && (
                  <div
                    className="flex items-center justify-center gap-1.5 py-2 text-[11px] font-bold tracking-wider text-white"
                    style={{ background: accentColor }}
                  >
                    <Sparkles className="w-3.5 h-3.5" /> {plan.badge}
                  </div>
                )}

                <div className="flex flex-col flex-grow p-6 lg:p-8">
                  {/* Plan name */}
                  <span className="text-[10px] font-bold uppercase tracking-[3px] text-slate-400 mb-3">
                    {plan.name}
                  </span>

                  {/* Price */}
                  <div className="mb-2">
                    <span className="text-3xl sm:text-4xl font-display font-black text-white">
                      <span className="text-lg align-top text-slate-400">&#8377;</span>
                      {plan.price}
                    </span>
                    <span className="text-sm font-medium text-slate-500">/{plan.period.split(' ')[1]}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                    {plan.desc}
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-white/8 mb-6" />

                  {/* Features */}
                  <ul className="space-y-3.5 mb-8 flex-grow">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-slate-300">
                        <div
                          className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{
                            background: `${accentColor}15`,
                          }}
                        >
                          <Check className="w-3 h-3" style={{ color: accentLight }} />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                      plan.highlighted
                        ? 'text-white hover:shadow-lg'
                        : 'text-slate-300 border border-white/10 hover:bg-white/5 hover:border-white/20'
                    }`}
                    style={plan.highlighted ? {
                      background: `linear-gradient(135deg, ${accentColor}, ${isStock ? '#0077B6' : '#E68A00'})`,
                      boxShadow: `0 4px 20px ${accentColor}30`,
                    } : {}}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom note */}
        <AnimatedSection delay={300}>
          <p className="text-center text-sm text-slate-500 mt-10">
            All plans include a 14-day free trial. No credit card required.
            <br className="hidden sm:block" />
            Need a custom plan?{' '}
            <a href="#contact" className="font-semibold underline underline-offset-2" style={{ color: accentLight }}>
              Talk to our team
            </a>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
