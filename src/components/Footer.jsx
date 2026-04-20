import { Phone, Mail, ArrowRight, ArrowUpRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function Footer({ mode }) {
  const isStock = mode === 'stockflow';
  const brandName = isStock ? 'StockFlow' : 'HappyTable';

  return (
    <footer id="contact" className="bg-slate-50 border-t border-slate-100">
      {/* CTA Section — clean, light, inline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <AnimatedSection className="text-center">
          <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-black text-slate-800 mb-3">
            Ready to transform your business?
          </h3>
          <p className="text-sm text-slate-500 mb-7 max-w-md mx-auto">
            Join 10,000+ businesses already using our platform. Start free — no credit card needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className={`px-7 py-3 rounded-xl font-bold text-sm text-white transition-all hover:shadow-md flex items-center justify-center gap-2 ${
              isStock ? 'bg-brand-blue hover:bg-blue-700' : 'bg-brand-saffron hover:bg-orange-600'
            }`}>
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-7 py-3 rounded-xl font-bold text-sm text-slate-600 border border-slate-200 hover:bg-white hover:border-slate-300 transition-all">
              Schedule Demo
            </button>
          </div>
        </AnimatedSection>
      </div>

      {/* Divider */}
      <div className="border-t border-slate-200" />

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-[10px] text-white ${
                isStock ? 'bg-brand-blue' : 'bg-brand-saffron'
              }`}>
                MIT
              </div>
              <span className="font-display font-extrabold text-lg text-slate-800 tracking-tight">
                {brandName}<span className={isStock ? 'text-brand-blue' : 'text-brand-saffron'}>.</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-5 max-w-xs">
              The digital backbone for modern businesses. From stock flow to financial growth, we manage it all.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-sm text-slate-600 font-medium">
                <Phone className="w-4 h-4 text-slate-400" /> 7892953489
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-600 font-medium">
                <Mail className="w-4 h-4 text-slate-400" /> support.mit@gmail.com
              </div>
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Solutions', links: ['Inventory Pro', 'Restaurant POS', 'Kitchen Display'] },
            { title: 'Company', links: ['About MIT', 'Careers', 'Support 24/7'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms', 'Cookies'] },
          ].map((section, i) => (
            <div key={i}>
              <h6 className="text-[10px] font-bold uppercase tracking-[2px] text-slate-400 mb-4">
                {section.title}
              </h6>
              <ul className="space-y-2.5">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <a href="#" className="group flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800 transition-colors">
                      {link}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[11px] text-slate-400">&copy; 2026 MyInventoryTable. All rights reserved.</p>
          <div className="flex gap-3">
            <span className="px-2 py-1 rounded bg-slate-100 text-[10px] font-semibold text-slate-400 italic">2026 SaaS Excellence</span>
            <span className="px-2 py-1 rounded bg-slate-100 text-[10px] font-semibold text-slate-400 italic">Top POS Solution</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
