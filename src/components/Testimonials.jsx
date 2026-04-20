import { Star } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const reviews = [
  {
    text: 'StockFlow transformed how we manage our 3 retail locations. The multi-warehouse feature is a game-changer.',
    name: 'Sarah Johnson',
    role: 'Owner, Urban Retail Co.',
    initials: 'SJ',
    bg: 'bg-blue-500',
  },
  {
    text: "Finally, an inventory tool that's actually affordable. We saved massive time switching to StockFlow for our restaurant.",
    name: 'Mike Rodriguez',
    role: 'Founder, FreshBites Inc.',
    initials: 'MR',
    bg: 'bg-purple-500',
  },
  {
    text: 'The mobile app lets me check inventory from anywhere. Perfect for managing my food truck business on the go.',
    name: 'Emma Liu',
    role: 'Chef, BiteMe Catering',
    initials: 'EL',
    bg: 'bg-pink-500',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12 lg:mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase mb-4 bg-purple-50 text-purple-600">
            Testimonials
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 mb-3 tracking-tight">
            Loved by <span className="gradient-text-blue">10,000+</span> businesses
          </h2>
          <p className="text-sm sm:text-base text-slate-500">See what our customers have to say.</p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <div className="group h-full p-6 lg:p-7 rounded-xl bg-white border border-slate-100 hover:shadow-lg hover:border-slate-200 transition-all duration-300 flex flex-col">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">"{review.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className={`w-9 h-9 rounded-full ${review.bg} flex items-center justify-center font-bold text-xs text-white`}>
                    {review.initials}
                  </div>
                  <div>
                    <div className="font-bold text-slate-700 text-sm">{review.name}</div>
                    <div className="text-[11px] text-slate-400">{review.role}</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
