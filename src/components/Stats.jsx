import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Award, ShieldCheck, Headphones } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const stats = [
  { value: 10000, suffix: '+', label: 'Businesses trust us', icon: TrendingUp },
  { value: 14, suffix: '+', label: 'Years of excellence', icon: Award },
  { value: 99.9, suffix: '%', label: 'Uptime guarantee', icon: ShieldCheck },
  { value: 2, suffix: 'min', label: 'Avg. support response', icon: Headphones },
];

function AnimatedCounter({ value, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const animate = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(eased * value);
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  const displayValue = Number.isInteger(value)
    ? Math.round(count).toLocaleString('en-IN')
    : count.toFixed(1);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}{suffix}
    </span>
  );
}

export default function Stats({ mode }) {
  const isStock = mode === 'stockflow';
  const accentColor = isStock ? '#0089D0' : '#FF9800';
  const accentLight = isStock ? '#00A8FF' : '#FFB74D';

  return (
    <section className="relative py-16 lg:py-20 bg-brand-dark noise-overlay overflow-hidden">
      {/* Subtle glow */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[400px] rounded-full blur-[180px] opacity-10"
        style={{ background: accentColor }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-16">
            {/* Left: Title */}
            <div className="lg:w-[320px] flex-shrink-0">
              <span
                className="inline-block text-xs font-bold uppercase tracking-wider mb-3"
                style={{ color: accentLight }}
              >
                How We Build Trust
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight">
                Amplifying The Key Metrics That Matter
              </h2>
            </div>

            {/* Right: Metrics */}
            <div className="flex-grow grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/10 w-full">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="lg:px-8 first:lg:pl-0 last:lg:pr-0 group">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                      style={{
                        background: `${accentColor}15`,
                        border: `1px solid ${accentColor}20`,
                      }}
                    >
                      <Icon className="w-5.5 h-5.5" style={{ color: accentLight }} />
                    </div>
                    <div className="font-display text-3xl sm:text-4xl font-black text-white mb-1 tracking-tight">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-sm text-slate-400 font-medium">{stat.label}</p>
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
