'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { hotelInfo } from '@/data/hotelInfo';
import { Award, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';

interface HotelIntroProps {
  onExploreClick: () => void;
}

export default function HotelIntro({ onExploreClick }: HotelIntroProps) {
  return (
    <section id="about" className="py-24 bg-ivory-50 text-charcoal-900 relative overflow-hidden">
      {/* Delicate background pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Image Frame */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85"
                alt="Hotel Royal Ganga Palace Atmosphere"
                className="w-full h-[450px] sm:h-[550px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-dark border border-gold-500/30 text-white flex items-center justify-between">
                <div>
                  <p className="font-serif text-sm font-bold text-gold-300">Traditional Indian Warmth</p>
                  <p className="text-xs text-gray-300 font-sans">Crafted for Pilgrims & Families</p>
                </div>
                <HeartHandshake className="w-8 h-8 text-gold-400 shrink-0" />
              </div>
            </div>

            {/* Decorative Offset Gold Frame */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold-500/30 rounded-2xl -z-0 hidden sm:block" />
          </motion.div>

          {/* Right Column: Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-500/10 border border-gold-500/20 text-gold-700 text-[11px] font-sans font-semibold tracking-widest uppercase">
              WELCOME TO ROYAL GANGA PALACE
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight leading-tight">
              Where Comfort Meets the <span className="text-gold-600">Spirit of Haridwar</span>
            </h2>

            <div className="space-y-4 text-charcoal-700 text-sm sm:text-base leading-relaxed font-sans font-normal">
              {hotelInfo.welcomeText.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-ivory-300">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-charcoal-900">Peaceful Haven</h4>
                  <p className="text-xs text-charcoal-500">Calm retreats after long ghat visits.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-charcoal-900">Spiritual Guidance</h4>
                  <p className="text-xs text-charcoal-500">Local darshan assistance on demand.</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <Link
                href="/rooms"
                onClick={onExploreClick}
                className="inline-flex items-center gap-3 text-xs font-sans font-bold uppercase tracking-widest text-charcoal-900 hover:text-gold-600 border-b-2 border-gold-500 pb-1 hover:border-gold-700 transition-all group"
              >
                <span>Discover Our Story & Accommodations</span>
                <ArrowRight className="w-4 h-4 text-gold-600 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
