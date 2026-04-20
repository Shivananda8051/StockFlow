import { Zap, CheckCircle, ArrowRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function Showcase({ mode }) {
  const isStock = mode === 'stockflow';

  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <AnimatedSection direction="left">
            <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase mb-5 ${
              isStock ? 'bg-blue-50 text-brand-blue' : 'bg-orange-50 text-brand-saffron'
            }`}>
              {isStock ? 'Smart Scanning' : 'Intelligent Orders'}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 leading-[1.15] tracking-tight mb-5">
              Your smartphone is your{' '}
              <span className={isStock ? 'gradient-text-blue' : 'gradient-text-saffron'}>best hardware.</span>
            </h3>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-8 max-w-md">
              Turn any mobile device into a professional terminal.
              No need for expensive dedicated scanners.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 border border-slate-100">
                <Zap className="w-4 h-4 text-brand-saffron" />
                <span className="text-sm font-bold text-slate-700">99.9% Accuracy</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 border border-slate-100">
                <CheckCircle className="w-4 h-4 text-brand-emerald" />
                <span className="text-sm font-bold text-slate-700">Cloud Sync</span>
              </div>
            </div>
            <a href="#" className={`inline-flex items-center gap-1.5 text-sm font-bold transition-colors ${
              isStock ? 'text-brand-blue hover:text-blue-700' : 'text-brand-saffron hover:text-orange-700'
            }`}>
              Learn more <ArrowRight className="w-4 h-4" />
            </a>
          </AnimatedSection>

          {/* Phone Image */}
          <AnimatedSection direction="right" delay={150}>
            <div className="relative max-w-xs sm:max-w-sm mx-auto">
              {/* Soft glow behind */}
              <div className={`absolute -inset-10 rounded-full blur-[60px] opacity-15 ${
                isStock ? 'bg-brand-blue' : 'bg-brand-saffron'
              }`} />
              <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl shadow-slate-300/40 border-[6px] border-slate-800 bg-slate-800">
                {/* Phone notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-800 rounded-b-2xl z-10" />
                <img
                  src="/images/mobile_scanner.png"
                  alt="Mobile App"
                  className="w-full block"
                />
              </div>

              {/* Floating scan notification */}
              <div className="absolute -top-2 -right-4 sm:-right-10 animate-float hidden sm:block">
                <div className="bg-white rounded-xl shadow-lg shadow-slate-200/50 border border-slate-100 px-3 py-2.5 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-md bg-green-50 flex items-center justify-center">
                    <CheckCircle className="w-3.5 h-3.5 text-brand-emerald" />
                  </div>
                  <div>
                    <div className="text-[9px] text-slate-400">Scanned</div>
                    <div className="text-xs font-bold text-slate-700">SKU #4829</div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
