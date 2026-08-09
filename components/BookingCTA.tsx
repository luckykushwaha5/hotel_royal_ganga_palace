'use client';

import { motion } from 'framer-motion';
import { Calendar, Sparkles, PhoneCall } from 'lucide-react';
import { hotelInfo } from '@/data/hotelInfo';

interface BookingCTAProps {
  onOpenBooking: () => void;
}

export default function BookingCTA({ onOpenBooking }: BookingCTAProps) {
  return (
    <section className="relative py-28 bg-charcoal-950 text-white overflow-hidden">
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2000&q=90"
          alt="Royal Stay Experience"
          className="w-full h-full object-cover object-center filter brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/75 to-charcoal-950/70" />
      </div>

      {/* Ambient Gold Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-500/15 rounded-full blur-[180px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/40 bg-charcoal-900/80 text-gold-300 text-[11px] font-sans font-semibold tracking-widest uppercase"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          RESERVE YOUR SANCTUARY
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-tight"
        >
          Your Haridwar Journey <br />
          <span className="gold-gradient-text">Begins Here.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto font-sans text-lg sm:text-xl text-gray-300 font-light"
        >
          Make your stay memorable at Hotel Royal Ganga Palace.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-4"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-10 py-5 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold uppercase tracking-widest text-xs rounded-full shadow-2xl hover:shadow-gold-500/40 transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <Calendar className="w-4 h-4 text-charcoal-950 group-hover:scale-110 transition-transform" />
            <span>Book Your Stay</span>
          </button>

          <a
            href={`tel:${hotelInfo.contact.phone}`}
            className="w-full sm:w-auto px-8 py-5 glass-dark text-white hover:text-gold-300 border border-gold-500/40 hover:border-gold-400 font-medium uppercase tracking-widest text-xs rounded-full transition-all duration-300 flex items-center justify-center gap-3"
          >
            <PhoneCall className="w-4 h-4 text-gold-400" />
            <span>Call Front Desk Direct</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
