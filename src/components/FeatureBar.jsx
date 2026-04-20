import * as Icons from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { featureBarItems } from '../data/features';

export default function FeatureBar({ mode }) {
  const items = featureBarItems[mode];
  const isStock = mode === 'stockflow';

  return (
    <section className="py-10 lg:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className={`rounded-2xl overflow-hidden transition-colors duration-500 ${
            isStock ? 'bg-brand-blue' : 'bg-brand-saffron'
          }`}>
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/15">
              {items.map((item, i) => {
                const Icon = Icons[item.icon];
                return (
                  <div key={i} className="group p-5 sm:p-6 lg:p-7 text-center hover:bg-white/10 transition-all cursor-pointer">
                    <span className="inline-block px-2.5 py-0.5 bg-white/20 text-white text-[10px] font-bold rounded-full mb-3">
                      {item.badge}
                    </span>
                    <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-white/15 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      {Icon && <Icon className="w-5 h-5" />}
                    </div>
                    <h3 className="text-white font-bold text-xs sm:text-sm">{item.title}</h3>
                  </div>
                );
              })}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
