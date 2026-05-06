import { Phone, Mail, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function Footer({ mode }) {
  const isStock = mode === 'stockflow';
  const brandName = isStock ? 'StockFlow' : 'HappyTable';
  const accentColor = isStock ? '#0089D0' : '#FF9800';
  const accentLight = isStock ? '#00A8FF' : '#FFB74D';

  return (
    <footer id="contact" className="bg-brand-dark-2 border-t border-white/5">
      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <AnimatedSection className="text-center">
          <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-white mb-4 tracking-tight">
            Ready to Transform{' '}
            <span className={isStock ? 'gradient-text-blue' : 'gradient-text-saffron'}>
              Your Business?
            </span>
          </h3>
          <p className="text-base text-slate-400 mb-8 max-w-lg mx-auto">
            Join 10,000+ businesses across India already using our platform. Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              className="group px-8 py-4 rounded-xl font-bold text-sm text-white transition-all hover:shadow-xl flex items-center justify-center gap-2"
              style={{
                background: `linear-gradient(135deg, ${accentColor}, ${isStock ? '#0077B6' : '#E68A00'})`,
                boxShadow: `0 4px 20px ${accentColor}25`,
              }}
            >
              Start Free 14-Day Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-xl font-bold text-sm text-slate-300 border border-white/10 hover:bg-white/5 hover:border-white/20 transition-all">
              Schedule a Demo
            </button>
          </div>
        </AnimatedSection>
      </div>

      {/* Divider */}
      <div className="border-t border-white/5" />

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-[10px] text-white shadow-lg"
                style={{
                  background: accentColor,
                  boxShadow: `0 4px 15px ${accentColor}25`,
                }}
              >
                MIT
              </div>
              <span className="font-display font-extrabold text-lg text-white tracking-tight">
                {brandName}<span style={{ color: accentLight }}>.</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-xs">
              The complete digital backbone for modern Indian businesses. From inventory management to restaurant operations, we power growth at every step.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="w-4 h-4 text-slate-500" />
                <span>+91 78929 53489</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="w-4 h-4 text-slate-500" />
                <span>support@myinventorytable.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-slate-500" />
                <span>Bengaluru, India</span>
              </div>
            </div>
          </div>

          {/* Links - 2 columns on mobile, 3 individual columns on lg */}
          <div className="grid grid-cols-2 lg:contents gap-8">
            {[
              {
                title: 'Products',
                links: [
                  { name: 'Inventory Management', href: '#features' },
                  { name: 'Restaurant POS', href: '#features' },
                  { name: 'Kitchen Display', href: '#features' },
                  { name: 'Online Ordering', href: '#features' },
                  { name: 'Analytics Dashboard', href: '#features' },
                ],
              },
              {
                title: 'Company',
                links: [
                  { name: 'About Us', href: '#' },
                  { name: 'Careers', href: '#' },
                  { name: 'Blog', href: '#' },
                  { name: 'Support Center', href: '#' },
                  { name: 'Contact Us', href: '#contact' },
                ],
              },
              {
                title: 'Legal',
                links: [
                  { name: 'Privacy Policy', href: '#' },
                  { name: 'Terms of Service', href: '#' },
                  { name: 'Cookie Policy', href: '#' },
                  { name: 'Refund Policy', href: '#' },
                ],
              },
            ].map((section, i) => (
              <div key={i}>
                <h6 className="text-[10px] font-bold uppercase tracking-[2px] text-slate-500 mb-5">
                  {section.title}
                </h6>
                <ul className="space-y-3">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <a
                        href={link.href}
                        className="group flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {link.name}
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-500">
            &copy; 2026 MyInventoryTable Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-xs text-slate-500 font-medium">Made with purpose in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
