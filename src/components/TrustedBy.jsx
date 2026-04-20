import AnimatedSection from './AnimatedSection';

const trustItems = [
  'Retail Chains',
  'Cloud Kitchens',
  'Pharmacies',
  'Grocery Stores',
  'Restaurants',
  'Cafes & Bakeries',
  'Electronics Stores',
  'Hardware Shops',
  'Quick Service Restaurants',
  'Fine Dining',
  'Food Trucks',
  'Warehouses',
];

export default function TrustedBy({ mode }) {
  const isStock = mode === 'stockflow';
  const accent = isStock ? '#0089D0' : '#FF9800';

  return (
    <section className="relative py-14 lg:py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          {/* Stats row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mb-10">
            {[
              { num: '10,000+', label: 'Businesses Trust Us' },
              { num: '50+', label: 'Cities Across India' },
              { num: '5 Crore+', label: 'Monthly Transactions' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xl sm:text-2xl font-display font-black text-slate-800">{stat.num}</span>
                <span className="text-xs text-slate-400 font-medium">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Scrolling industry tags */}
          <div className="relative overflow-hidden scroll-shadow-left">
            <div className="flex animate-scroll-x gap-4" style={{ width: 'max-content' }}>
              {[...trustItems, ...trustItems].map((item, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium text-slate-500 bg-slate-50 border border-slate-100 transition-all hover:text-slate-700 hover:border-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
