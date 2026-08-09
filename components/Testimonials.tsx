'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsData } from '@/data/testimonials';
import { Quote, Star, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const current = testimonialsData[currentIndex];

  return (
    <section className="py-24 bg-charcoal-950 text-white relative overflow-hidden">
      {/* Background Gold Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/30 bg-charcoal-900/60 text-gold-300 text-[11px] font-sans font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            GUEST EXPERIENCES & FEEDBACK
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Memories of <span className="gold-gradient-text">Royal Hospitality</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative glass-dark p-8 sm:p-12 md:p-16 rounded-3xl border border-gold-500/30 shadow-2xl text-center space-y-8">
          
          <Quote className="w-12 h-12 text-gold-400/30 mx-auto" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Star Rating */}
              <div className="flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="font-serif text-lg sm:text-2xl font-light text-gray-100 leading-relaxed italic max-w-3xl mx-auto">
                "{current.comment}"
              </p>

              {/* Guest Meta */}
              <div className="space-y-1 pt-4 border-t border-charcoal-800/80">
                <h4 className="font-sans text-sm font-bold tracking-widest text-gold-300 uppercase">
                  {current.guestName}
                </h4>
                <p className="text-xs text-gray-400 font-sans">
                  {current.city} • Staying in <span className="text-gray-300">{current.roomType}</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full border border-gold-500/30 bg-charcoal-900 text-gold-400 hover:bg-gold-500 hover:text-charcoal-950 flex items-center justify-center transition-all duration-300"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots Indicator */}
            <div className="flex items-center gap-2 px-2">
              {testimonialsData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === index ? 'w-6 bg-gold-400' : 'w-2 bg-charcoal-700 hover:bg-gold-500/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full border border-gold-500/30 bg-charcoal-900 text-gold-400 hover:bg-gold-500 hover:text-charcoal-950 flex items-center justify-center transition-all duration-300"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
