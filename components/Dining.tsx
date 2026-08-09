'use client';

import { motion } from 'framer-motion';
import { Utensils, Sparkles, CheckCircle2, Coffee, Clock } from 'lucide-react';

interface DiningProps {
  onOpenBooking: () => void;
}

export default function Dining({ onOpenBooking }: DiningProps) {
  return (
    <section id="dining" className="py-24 bg-charcoal-950 text-white relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/30 bg-charcoal-900/60 text-gold-300 text-[11px] font-sans font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              PURE VEGETARIAN CULINARY HAVEN
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Flavours Worth <span className="gold-gradient-text">Staying For</span>
            </h2>

            <p className="font-sans text-gray-300 text-base sm:text-lg font-light leading-relaxed">
              At Hotel Royal Ganga Palace, dining is an essential extension of Indian hospitality. We prepare fresh, wholesome vegetarian Indian cuisine using authentic regional spices and high-quality ingredients, served in a serene, family-friendly atmosphere.
            </p>

            {/* Checklist */}
            <div className="space-y-3 pt-2 font-sans text-sm text-gray-300">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0" />
                <span>100% Pure Vegetarian Kitchen adhering to holy city traditions</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0" />
                <span>Freshly made North Indian specialties & wholesome thalis</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0" />
                <span>In-room dining option for quiet relaxation after long tours</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0" />
                <span>Spacious seating designed for large families and group dining</span>
              </div>
            </div>

            {/* Timings & Service Note */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-charcoal-800 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold-400" />
                <span>Breakfast, Lunch & Dinner Service</span>
              </div>
              <div className="flex items-center gap-2">
                <Coffee className="w-4 h-4 text-gold-400" />
                <span>Fresh Morning Chai & Beverages</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold uppercase tracking-widest text-xs rounded-full shadow-xl hover:shadow-gold-500/30 transition-all duration-300 flex items-center gap-3"
              >
                <Utensils className="w-4 h-4" />
                <span>Inquire About Meals & Reservations</span>
              </button>
            </div>
          </motion.div>

          {/* Right Image Layout */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden border-2 border-gold-500/30 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=85"
                alt="Pure Vegetarian Dining Spread"
                className="w-full h-[400px] sm:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-dark border border-gold-500/30">
                <p className="font-serif text-sm font-bold text-gold-300">Fresh • Pure • Wholesome</p>
                <p className="text-xs text-gray-300 font-sans">Traditional flavors tailored for family comfort.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
