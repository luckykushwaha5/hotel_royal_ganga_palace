'use client';

import { motion } from 'framer-motion';
import { hotelInfo } from '@/data/hotelInfo';
import { MapPin, Phone, Mail, Navigation, Sparkles, Landmark, ExternalLink, Sparkle } from 'lucide-react';

export default function LocationSection() {
  const nearbyLandmarks = [
    { title: "Har Ki Pauri & Ganga Ghats", desc: "Central holy ghat for evening Aarti & sacred bathing dip." },
    { title: "Haridwar Railway Station", desc: "Main rail transit hub connecting major Indian cities." },
    { title: "Mansa Devi Temple Ropeway", desc: "Scenic cable car ascent to Bilwa Parvat hilltop shrine." },
    { title: "Chandi Devi Temple", desc: "Siddhapeeth temple on Neel Parvat across River Ganga." },
    { title: "Bara Bazar & Local Markets", desc: "Traditional bazaars for spiritual artifacts, brassware, and sweets." },
  ];

  return (
    <section id="location" className="py-24 bg-ivory-50 text-charcoal-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-500/10 border border-gold-500/20 text-gold-700 text-[11px] font-sans font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            CONVENIENT CITY BASE
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-charcoal-900">
            Your Gateway to <span className="text-gold-600">Haridwar</span>
          </h2>

          <p className="font-sans text-charcoal-600 text-sm sm:text-base font-normal">
            Easily accessible for pilgrims, families, and tour groups visiting Uttarakhand.
          </p>
        </div>

        {/* Grid Layout: Contact Info & Nearby Landmarks + Map Embed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Contact & Nearby Attractions */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6 flex flex-col justify-between"
          >
            {/* Contact Box */}
            <div className="p-8 rounded-2xl bg-white border border-ivory-300 shadow-md space-y-6">
              <h3 className="font-serif text-xl font-bold text-charcoal-900 border-b border-ivory-200 pb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-gold-600" />
                <span>Hotel Contact Details</span>
              </h3>

              <div className="space-y-4 font-sans text-xs sm:text-sm text-charcoal-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-600 shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-charcoal-900">{hotelInfo.name}</p>
                    <p className="text-charcoal-600">{hotelInfo.contact.address}</p>
                    <p className="text-charcoal-500">{hotelInfo.contact.city}, {hotelInfo.contact.state} - {hotelInfo.contact.pincode}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold-600 shrink-0" />
                  <div>
                    <p className="text-charcoal-500 text-[11px] uppercase tracking-wider">Reception Helpline</p>
                    <p className="font-bold text-charcoal-900">{hotelInfo.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold-600 shrink-0" />
                  <div>
                    <p className="text-charcoal-500 text-[11px] uppercase tracking-wider">Email Inquiry</p>
                    <p className="font-bold text-charcoal-900">{hotelInfo.contact.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Nearby Attractions Card */}
            <div className="p-8 rounded-2xl bg-charcoal-950 text-white border border-gold-500/30 space-y-4 flex-1">
              <h4 className="font-serif text-lg font-bold text-gold-300 flex items-center gap-2">
                <Landmark className="w-5 h-5 text-gold-400" />
                <span>Nearby Spiritual Highlights</span>
              </h4>

              <div className="space-y-3 pt-2">
                {nearbyLandmarks.map((lm, idx) => (
                  <div key={idx} className="flex items-start gap-3 border-b border-charcoal-800 pb-2.5 last:border-0 last:pb-0">
                    <Sparkle className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-1" />
                    <div>
                      <p className="font-serif text-xs font-bold text-gray-200">{lm.title}</p>
                      <p className="text-[11px] text-gray-400 font-sans font-light">{lm.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Map Embed Box */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7 rounded-2xl overflow-hidden border border-ivory-300 shadow-xl bg-white flex flex-col h-full min-h-[450px]"
          >
            <div className="p-4 bg-charcoal-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-gold-400" />
                <span className="font-serif text-sm font-bold text-gold-300">Haridwar Location Map</span>
              </div>
              <a
                href={hotelInfo.contact.mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold text-xs rounded-full flex items-center gap-1.5 transition-colors shadow-md"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="flex-1 w-full relative">
              <iframe
                title="Hotel Royal Ganga Palace Location Map"
                src={hotelInfo.contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
