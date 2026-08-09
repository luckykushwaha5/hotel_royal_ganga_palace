'use client';

import { motion } from 'framer-motion';
import { MapPin, Heart, ShieldCheck, Users, Compass, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: MapPin,
      title: "Prime Holy Location",
      desc: "Conveniently positioned for easy access to the Ganga ghats, Har Ki Pauri, and city transport hubs."
    },
    {
      icon: Heart,
      title: "Warm Royal Hospitality",
      desc: "Attentive, personalized care ensuring a serene and welcoming experience for every guest."
    },
    {
      icon: ShieldCheck,
      title: "Comfortable Sanctuary",
      desc: "Thoughtfully designed rooms equipped with plush bedding and modern climate control for peaceful rest."
    },
    {
      icon: Users,
      title: "Perfect for Families",
      desc: "Generous suite layouts and wholesome dining created for multi-generational families and groups."
    },
    {
      icon: Compass,
      title: "Explore Haridwar Easily",
      desc: "A hassle-free base for discovering temple darshans, cable cars, local bazaars, and evening Aarti."
    }
  ];

  return (
    <section className="py-24 bg-ivory-50 text-charcoal-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-500/10 border border-gold-500/20 text-gold-700 text-[11px] font-sans font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            THE ROYAL ADVANTAGE
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-charcoal-900">
            Why Choose <span className="text-gold-600">Royal Ganga Palace</span>
          </h2>

          <p className="font-sans text-charcoal-600 text-sm sm:text-base font-normal">
            Commitment to genuine hospitality, cleanliness, and guest peace of mind.
          </p>
        </div>

        {/* 5 Pillar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-white border border-ivory-300 hover:border-gold-500/40 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 text-gold-700 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-charcoal-950 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-serif text-base font-bold text-charcoal-900 group-hover:text-gold-700 transition-colors">
                    {item.title}
                  </h3>

                  <p className="font-sans text-xs text-charcoal-600 font-normal leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-ivory-200 text-[10px] uppercase tracking-widest text-gold-600 font-semibold">
                  0{idx + 1} Pillar
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
