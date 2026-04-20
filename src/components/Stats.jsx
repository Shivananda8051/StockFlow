import { TrendingUp, ShoppingBag, Server, Headphones } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const stats = [
  { value: '10K+', label: 'Active Businesses', icon: TrendingUp, color: 'bg-blue-50 text-brand-blue' },
  { value: '50L+', label: 'Monthly Transactions', icon: ShoppingBag, color: 'bg-purple-50 text-purple-600' },
  { value: '99.9%', label: 'Uptime Guarantee', icon: Server, color: 'bg-emerald-50 text-brand-emerald' },
  { value: '24/7', label: 'Expert Support', icon: Headphones, color: 'bg-orange-50 text-brand-saffron' },
];

export default function Stats({ mode }) {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="group text-center p-6 lg:p-8 rounded-xl bg-slate-50 border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3 ${stat.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 mb-1 tracking-tight">
                    {stat.value}
                  </div>
                  <p className="text-slate-400 font-semibold text-xs">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
