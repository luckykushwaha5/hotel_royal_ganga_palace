'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Bed, Eye, CheckCircle2, Calendar } from 'lucide-react';
import { Room } from '@/data/rooms';

interface RoomModalProps {
  room: Room | null;
  onClose: () => void;
  onBookNow: (roomName: string) => void;
}

export default function RoomModal({ room, onClose, onBookNow }: RoomModalProps) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  if (!room) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-charcoal-950/85 backdrop-blur-md">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl bg-charcoal-900 border border-gold-500/30 rounded-3xl shadow-2xl overflow-hidden text-white my-8 flex flex-col max-h-[90vh]"
        >
          {/* Header Bar */}
          <div className="p-6 bg-charcoal-950 border-b border-charcoal-800 flex items-center justify-between shrink-0">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-sans font-semibold">
                {room.category}
              </span>
              <h3 className="font-serif text-2xl font-bold text-white">
                {room.name}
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
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1">
            
            {/* Gallery Image Display */}
            <div className="space-y-3">
              <div className="h-72 sm:h-96 w-full rounded-2xl overflow-hidden relative border border-gold-500/20">
                <img
                  src={room.gallery[activePhotoIdx] || room.image}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {room.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      activePhotoIdx === idx ? 'border-gold-400 scale-105' : 'border-charcoal-800 opacity-60'
                    }`}
                  >
                    <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Room Specs Line */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl glass-dark border border-gold-500/20 text-center text-xs">
              <div>
                <p className="text-gold-400 font-sans text-[10px] uppercase">Capacity</p>
                <p className="font-serif font-bold text-white flex items-center justify-center gap-1 mt-1">
                  <Users className="w-3.5 h-3.5 text-gold-400" /> {room.capacity}
                </p>
              </div>
              <div>
                <p className="text-gold-400 font-sans text-[10px] uppercase">Bed Type</p>
                <p className="font-serif font-bold text-white flex items-center justify-center gap-1 mt-1">
                  <Bed className="w-3.5 h-3.5 text-gold-400" /> {room.bedType}
                </p>
              </div>
              <div>
                <p className="text-gold-400 font-sans text-[10px] uppercase">Room Size</p>
                <p className="font-serif font-bold text-white mt-1">{room.size}</p>
              </div>
              <div>
                <p className="text-gold-400 font-sans text-[10px] uppercase">View</p>
                <p className="font-serif font-bold text-white flex items-center justify-center gap-1 mt-1">
                  <Eye className="w-3.5 h-3.5 text-gold-400" /> {room.view}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h4 className="font-serif text-lg font-bold text-gold-300">Room Overview</h4>
              <p className="font-sans text-sm text-gray-300 leading-relaxed font-light">
                {room.fullDescription}
              </p>
            </div>

            {/* Amenities Grid */}
            <div className="space-y-3">
              <h4 className="font-serif text-lg font-bold text-gold-300">Included Amenities</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-200">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Action */}
          <div className="p-6 bg-charcoal-950 border-t border-charcoal-800 flex items-center justify-between shrink-0">
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-sans">Seasonal Rates</p>
              <p className="font-serif text-lg font-bold text-gold-300">{room.priceNote}</p>
            </div>

            <button
              onClick={() => {
                onClose();
                onBookNow(room.name);
              }}
              className="px-8 py-3.5 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold uppercase tracking-widest text-xs rounded-full shadow-lg transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book This Room</span>
            </button>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
