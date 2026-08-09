'use client';

import { motion } from 'framer-motion';
import { Compass, Sparkles, MapPin, Sun, Heart } from 'lucide-react';
import { attractionsData } from '@/data/attractions';

interface HaridwarExperienceProps {
  onOpenAttractions: () => void;
}

export default function HaridwarExperience({ onOpenAttractions }: HaridwarExperienceProps) {
  return (
    <section id="haridwar" className="relative py-28 bg-charcoal-950 text-white overflow-hidden">
      {/* Background Parallax Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1609946782912-6738b556b627?auto=format&fit=crop&w=2000&q=90"
          alt="Ganga Aarti Rituals Haridwar"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/85 to-charcoal-950/70" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Narrative Block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/40 bg-charcoal-900/80 text-gold-300 text-[11px] font-sans font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              DESTINATION IMMERSION
            </div>

            <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
              Experience the <span className="gold-gradient-text">Soul of Haridwar</span>
            </h2>

            <p className="font-sans text-gray-300 text-base sm:text-lg font-light leading-relaxed">
              Known as the 'Gateway to the Gods', Haridwar welcomes millions of souls seeking peace along the holy banks of Mother Ganga. From the rhythmic chanting of the evening Aarti at Har Ki Pauri to ancient hilltop temples, your stay at Hotel Royal Ganga Palace places you close to the holy rhythm of the city.
            </p>

            {/* Quick Attraction Highlights Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
              <div className="p-3 rounded-xl glass-dark border border-gold-500/20 text-center">
                <Sun className="w-5 h-5 text-gold-400 mx-auto mb-1" />
                <p className="font-serif text-xs font-bold text-white">Har Ki Pauri</p>
                <p className="text-[10px] text-gray-400">Holy Dip</p>
              </div>

              <div className="p-3 rounded-xl glass-dark border border-gold-500/20 text-center">
                <Heart className="w-5 h-5 text-gold-400 mx-auto mb-1" />
                <p className="font-serif text-xs font-bold text-white">Ganga Aarti</p>
                <p className="text-[10px] text-gray-400">Evening Blessing</p>
              </div>

              <div className="p-3 rounded-xl glass-dark border border-gold-500/20 text-center">
                <MapPin className="w-5 h-5 text-gold-400 mx-auto mb-1" />
                <p className="font-serif text-xs font-bold text-white">Mansa Devi</p>
                <p className="text-[10px] text-gray-400">Scenic Ropeway</p>
              </div>

              <div className="p-3 rounded-xl glass-dark border border-gold-500/20 text-center">
                <Compass className="w-5 h-5 text-gold-400 mx-auto mb-1" />
                <p className="font-serif text-xs font-bold text-white">Local Culture</p>
                <p className="text-[10px] text-gray-400">Bazaars & Crafts</p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                onClick={onOpenAttractions}
                className="px-8 py-4 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold uppercase tracking-widest text-xs rounded-full shadow-xl hover:shadow-gold-500/30 transition-all duration-300 flex items-center gap-3"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Haridwar Attractions</span>
              </button>
            </div>
          </motion.div>

          {/* Right Visual Image Showcase Collage */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80"
                alt="Ganga River Ghats"
                className="w-full h-48 sm:h-56 object-cover rounded-2xl border border-gold-500/30 shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1626014903708-69022634351a?auto=format&fit=crop&w=600&q=80"
                alt="Temple Architecture"
                className="w-full h-40 sm:h-48 object-cover rounded-2xl border border-gold-500/30 shadow-lg"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="https://images.unsplash.com/photo-1609946782912-6738b556b627?auto=format&fit=crop&w=600&q=80"
                alt="Ganga Aarti Lamps"
                className="w-full h-56 sm:h-64 object-cover rounded-2xl border border-gold-500/30 shadow-lg"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
