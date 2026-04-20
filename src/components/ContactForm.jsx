import { useState } from 'react';
import { Send } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function ContactForm({ mode }) {
  const isStock = mode === 'stockflow';
  const accentColor = isStock ? '#0089D0' : '#FF9800';
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', city: '', business: '', interest: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const interests = isStock
    ? ['Inventory Management', 'GST Invoicing', 'Multi-Location Control', 'Analytics Dashboard', 'Full Suite']
    : ['Restaurant POS', 'Kitchen Display System', 'QR Table Ordering', 'Online Order Aggregation', 'Full Suite'];

  return (
    <section id="contact" className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto rounded-3xl bg-slate-50 border border-slate-100 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-0">

          {/* Left: Text */}
          <div className="p-10 lg:p-14 flex flex-col justify-center">
            <AnimatedSection>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 leading-tight tracking-tight mb-4">
                We'd love to answer your questions
              </h2>
              <p className="text-base text-slate-500 leading-relaxed">
                Have a query? We'd be happy to answer any questions you might have. Fill out the form and our team will get back to you within 24 hours.
              </p>
            </AnimatedSection>
          </div>

          {/* Right: Form */}
          <div className="p-10 lg:p-14">
            <AnimatedSection delay={100}>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-colors"
                      placeholder="you@business.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-colors"
                      placeholder="Your city"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Business Name</label>
                  <input
                    type="text"
                    name="business"
                    value={formData.business}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-colors"
                    placeholder="Your business name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Interested In</label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setFormData({ ...formData, interest: item })}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          formData.interest === item
                            ? 'text-white'
                            : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                        style={formData.interest === item ? {
                          background: accentColor,
                          borderColor: accentColor,
                        } : {}}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-[15px] text-white transition-all hover:shadow-lg"
                  style={{
                    background: accentColor,
                    boxShadow: `0 4px 15px ${accentColor}25`,
                  }}
                >
                  Submit <Send className="w-4 h-4" />
                </button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
