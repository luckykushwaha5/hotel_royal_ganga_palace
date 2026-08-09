'use client';

import { motion } from 'framer-motion';
import { amenitiesData } from '@/data/amenities';
import {
  Bed,
  Wifi,
  Clock,
  Utensils,
  Car,
  ConciergeBell,
  Users,
  Compass,
  Shirt,
  Sparkles,
  LucideIcon
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Bed,
  Wifi,
  Clock,
  Utensils,
  Car,
  ConciergeBell,
  Users,
  Compass,
  Shirt
};

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-ivory-50 text-charcoal-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-500/10 border border-gold-500/20 text-gold-700 text-[11px] font-sans font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            ELEGANT FACILITIES
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-charcoal-900">
            Thoughtful Comforts <span className="text-gold-600">for Every Traveler</span>
          </h2>

          <p className="font-sans text-charcoal-600 text-sm sm:text-base font-normal">
            Designed to ensure smooth transitions between your spiritual excursions and restful evenings in Haridwar.
          </p>
        </div>

        {/* Clean Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenitiesData.map((item, index) => {
            const IconComponent = iconMap[item.iconName] || Sparkles;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group p-8 rounded-2xl bg-white border border-ivory-300 hover:border-gold-500/40 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-700 flex items-center justify-center shrink-0 group-hover:bg-gold-500 group-hover:text-charcoal-950 transition-colors duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-lg font-bold text-charcoal-900 group-hover:text-gold-700 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="font-sans text-xs text-charcoal-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Subtle Hover Accent Bar */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gold-500 group-hover:w-full transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
