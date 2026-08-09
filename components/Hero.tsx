'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, Compass, Calendar } from 'lucide-react';
import { hotelInfo } from '@/data/hotelInfo';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-charcoal-950">
      {/* Background Image Container with Cinematic Zoom */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2000&q=90"
          alt="Sacred Ganga River Haridwar"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark Overlay System for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-charcoal-950/40" />
        <div className="absolute inset-0 bg-charcoal-950/30 backdrop-brightness-90" />
      </motion.div>

      {/* Decorative Gold Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Main Content Box */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        
        {/* Eyebrow Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-charcoal-900/60 text-gold-300 backdrop-blur-md mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
          <span className="text-[11px] font-sans font-semibold tracking-[0.3em] uppercase">
            HARIDWAR • UTTARAKHAND • INDIA
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.15] mb-6"
        >
          A Royal Stay by the <br className="hidden sm:inline" />
          <span className="gold-gradient-text">Sacred Ganga</span>
        </motion.h1>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="max-w-2xl mx-auto font-sans text-base sm:text-lg md:text-xl text-gray-300 font-light leading-relaxed mb-10"
        >
          {hotelInfo.subTagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold uppercase tracking-widest text-xs rounded-full shadow-2xl hover:shadow-gold-500/40 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <Calendar className="w-4 h-4 text-charcoal-950 group-hover:scale-110 transition-transform" />
            <span>Book Your Stay</span>
          </button>

          <Link
            href="/about"
            className="w-full sm:w-auto px-8 py-4 glass-dark text-white hover:text-gold-300 border border-gold-500/30 hover:border-gold-400 font-medium uppercase tracking-widest text-xs rounded-full transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <Compass className="w-4 h-4 text-gold-400 group-hover:rotate-45 transition-transform" />
            <span>Explore Hotel</span>
          </Link>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray-400 text-[10px] uppercase tracking-[0.25em]"
      >
        <span className="text-gold-400/80">Scroll to Explore</span>
        <Link href="/about" aria-label="Scroll Down">
          <ChevronDown className="w-5 h-5 text-gold-400 animate-bounce" />
        </Link>
      </motion.div>
    </section>
  );
}
