'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryData, galleryCategories, GalleryItem } from '@/data/gallery';
import { Maximize2, Sparkles } from 'lucide-react';

interface GalleryProps {
  onOpenLightbox: (item: GalleryItem) => void;
}

export default function Gallery({ onOpenLightbox }: GalleryProps) {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredItems = activeTab === 'all'
    ? galleryData
    : galleryData.filter((item) => item.category === activeTab);

  return (
    <section id="gallery" className="py-24 bg-ivory-50 text-charcoal-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-500/10 border border-gold-500/20 text-gold-700 text-[11px] font-sans font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            PHOTO COLLECTION
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-charcoal-900">
            Moments at <span className="text-gold-600">Royal Ganga Palace</span>
          </h2>

          <p className="font-sans text-charcoal-600 text-sm sm:text-base font-normal">
            Immerse yourself in our tranquil spaces, elegant suites, vegetarian dining, and sacred Haridwar surroundings.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap justify-start sm:justify-center items-center gap-2 sm:gap-3 mb-8 sm:mb-12 px-2 sm:px-0 pb-2 sm:pb-0">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-semibold tracking-wider uppercase whitespace-nowrap transition-all duration-300 shrink-0 sm:shrink ${
                activeTab === cat.id
                  ? 'bg-gold-500 text-charcoal-950 shadow-md scale-105'
                  : 'bg-white border border-ivory-300 text-charcoal-700 hover:border-gold-500/40 hover:text-gold-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Showcase */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => onOpenLightbox(item)}
                className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                
                {/* Hover Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between" />

                {/* Caption & Zoom Icon */}
                <div className="absolute inset-x-0 bottom-0 p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 text-white flex items-end justify-between">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase font-sans tracking-widest text-gold-400 font-semibold">
                      {item.category}
                    </p>
                    <h4 className="font-serif text-lg font-bold text-white">{item.title}</h4>
                    <p className="text-xs text-gray-300 font-sans line-clamp-1">{item.caption}</p>
                  </div>

                  <div className="w-9 h-9 rounded-full bg-gold-500/80 text-charcoal-950 flex items-center justify-center shrink-0 shadow-lg">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
