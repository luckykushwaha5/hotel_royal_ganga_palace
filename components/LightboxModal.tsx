'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem, galleryData } from '@/data/gallery';

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onSelectNext: () => void;
  onSelectPrev: () => void;
}

export default function LightboxModal({ item, onClose, onSelectNext, onSelectPrev }: LightboxModalProps) {
  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/95 backdrop-blur-xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-3 rounded-full bg-charcoal-900/80 text-white hover:bg-gold-500 hover:text-charcoal-950 transition-colors shadow-lg"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Prev Arrow */}
        <button
          onClick={onSelectPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-charcoal-900/80 text-white hover:bg-gold-500 hover:text-charcoal-950 transition-colors shadow-lg hidden sm:flex"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Next Arrow */}
        <button
          onClick={onSelectNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-charcoal-900/80 text-white hover:bg-gold-500 hover:text-charcoal-950 transition-colors shadow-lg hidden sm:flex"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Main Display Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="max-w-5xl w-full flex flex-col items-center space-y-4"
        >
          <div className="relative max-h-[75vh] w-full rounded-2xl overflow-hidden shadow-2xl border border-gold-500/30 flex items-center justify-center bg-black">
            <img
              src={item.image}
              alt={item.title}
              className="max-h-[75vh] w-auto max-w-full object-contain"
            />
          </div>

          {/* Caption Box */}
          <div className="text-center space-y-1 text-white max-w-xl">
            <span className="text-[10px] uppercase font-sans tracking-widest text-gold-400 font-semibold">
              {item.category}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">{item.title}</h3>
            <p className="font-sans text-xs sm:text-sm text-gray-300 font-light">{item.caption}</p>
          </div>
        </motion.div>

      </div>
    </AnimatePresence>
  );
}
