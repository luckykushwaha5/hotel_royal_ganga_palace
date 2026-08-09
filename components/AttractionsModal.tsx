'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, MapPin, CheckCircle2, Compass } from 'lucide-react';
import { attractionsData } from '@/data/attractions';

interface AttractionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AttractionsModal({ isOpen, onClose }: AttractionsModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-charcoal-950/85 backdrop-blur-md">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl bg-charcoal-900 border border-gold-500/30 rounded-3xl shadow-2xl overflow-hidden text-white my-8 flex flex-col max-h-[88vh]"
        >
          {/* Header Bar */}
          <div className="p-6 bg-charcoal-950 border-b border-charcoal-800 flex items-center justify-between shrink-0">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-sans font-semibold">
                DESTINATION GUIDE
              </span>
              <h3 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                <Compass className="w-6 h-6 text-gold-400" />
                <span>Explore Sacred Haridwar</span>
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-charcoal-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {attractionsData.map((attraction) => (
                <div
                  key={attraction.id}
                  className="rounded-2xl overflow-hidden glass-dark border border-gold-500/20 space-y-4 flex flex-col justify-between"
                >
                  <div className="h-48 w-full overflow-hidden relative">
                    <img
                      src={attraction.image}
                      alt={attraction.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-charcoal-950/80 px-2.5 py-1 rounded text-[10px] uppercase tracking-widest text-gold-300 font-bold border border-gold-500/30">
                      {attraction.category}
                    </div>
                  </div>

                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h4 className="font-serif text-xl font-bold text-white">{attraction.name}</h4>
                      <p className="font-sans text-xs text-gray-300 font-light leading-relaxed">
                        {attraction.fullDesc}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-3 border-t border-charcoal-800 text-xs">
                      {attraction.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-gray-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Close */}
          <div className="p-4 bg-charcoal-950 border-t border-charcoal-800 text-center shrink-0">
            <button
              onClick={onClose}
              className="px-8 py-2.5 bg-gold-500 text-charcoal-950 font-bold text-xs uppercase tracking-widest rounded-full"
            >
              Close Guide
            </button>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
