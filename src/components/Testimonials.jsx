import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import { testimonials } from '../data/features';

export default function Testimonials({ mode }) {
  const isStock = mode === 'stockflow';
  const [startIndex, setStartIndex] = useState(0);
  const accentColor = isStock ? '#0089D0' : '#FF9800';

  const visibleCount = 3;
  const canNext = startIndex + visibleCount < testimonials.length;
  const canPrev = startIndex > 0;

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header row — title left, arrows right */}
        <AnimatedSection>
          <div className="flex items-end justify-between mb-12 lg:mb-14">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 leading-tight tracking-tight">
                Hear from our<br />clients
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => canPrev && setStartIndex(startIndex - 1)}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all ${
                  canPrev
                    ? 'border-slate-300 text-slate-500 hover:border-slate-400 hover:text-slate-700'
                    : 'border-slate-200 text-slate-300 cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => canNext && setStartIndex(startIndex + 1)}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all ${
                  canNext
                    ? 'text-white hover:shadow-lg'
                    : 'border-slate-200 text-slate-300 cursor-not-allowed'
                }`}
                style={canNext ? {
                  background: accentColor,
                  borderColor: accentColor,
                } : {}}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </AnimatedSection>

        {/* Testimonial cards — side by side row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {testimonials.slice(startIndex, startIndex + visibleCount).map((review, i) => (
            <AnimatedSection key={`${startIndex}-${i}`} delay={i * 80}>
              <div className="h-full flex flex-col p-7 lg:p-8 rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300">
                {/* Quote text */}
                <p className="text-[15px] text-slate-600 leading-relaxed mb-8 flex-grow">
                  {review.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                  <div className={`w-10 h-10 rounded-full ${review.bg} flex items-center justify-center font-bold text-xs text-white flex-shrink-0`}>
                    {review.initials}
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 text-[15px]">{review.name}</div>
                    <div className="text-xs text-slate-400">{review.role}</div>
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
