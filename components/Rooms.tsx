'use client';

import { motion } from 'framer-motion';
import { roomsData, Room } from '@/data/rooms';
import { Users, Bed, Eye, ArrowUpRight, Sparkles } from 'lucide-react';

interface RoomsProps {
  onSelectRoom: (room: Room) => void;
  onBookRoom: (roomName: string) => void;
}

export default function Rooms({ onSelectRoom, onBookRoom }: RoomsProps) {
  return (
    <section id="rooms" className="py-24 bg-charcoal-950 text-white relative overflow-hidden">
      {/* Background Gold Ambient Glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/30 bg-charcoal-900/60 text-gold-300 text-[11px] font-sans font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            ACCOMMODATIONS & SUITES
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Crafted for <span className="gold-gradient-text">Serene Relaxation</span>
          </h2>

          <p className="font-sans text-gray-400 text-sm sm:text-base font-light">
            Every room at Hotel Royal Ganga Palace blends traditional warmth with modern refinement, ensuring your retreat in Haridwar is peaceful and comforting.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {roomsData.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group relative rounded-2xl overflow-hidden glass-dark border border-gold-500/20 hover:border-gold-500/60 transition-all duration-500 flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-charcoal-950/80 backdrop-blur-md px-3 py-1 rounded-md border border-gold-500/30 text-[11px] font-sans font-semibold text-gold-300 uppercase tracking-widest">
                  {room.category}
                </div>

                {/* Price Note Badge */}
                <div className="absolute top-4 right-4 bg-gold-500/90 text-charcoal-950 px-3 py-1 rounded-md text-xs font-sans font-bold uppercase tracking-wider">
                  {room.priceNote}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between group-hover:-translate-y-1 transition-transform duration-300">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl font-bold text-white group-hover:text-gold-300 transition-colors">
                      {room.name}
                    </h3>
                  </div>

                  <p className="font-sans text-xs text-gold-400/90 tracking-wide font-medium italic">
                    "{room.tagline}"
                  </p>

                  <p className="font-sans text-sm text-gray-300 font-light line-clamp-2 leading-relaxed">
                    {room.shortDescription}
                  </p>

                  {/* Room Specs Line */}
                  <div className="flex flex-wrap gap-4 pt-2 text-xs text-gray-400 border-t border-charcoal-800">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-gold-400" />
                      <span>{room.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bed className="w-3.5 h-3.5 text-gold-400" />
                      <span>{room.bedType}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-gold-400" />
                      <span>{room.view}</span>
                    </div>
                  </div>
                </div>

                {/* Features Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {room.features.slice(0, 3).map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="px-2.5 py-1 rounded-md bg-charcoal-900 text-gray-300 text-[11px] font-sans border border-charcoal-800"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                {/* Buttons Action Bar */}
                <div className="flex items-center justify-between pt-4 border-t border-charcoal-800 gap-3">
                  <button
                    onClick={() => onSelectRoom(room)}
                    className="flex-1 py-2.5 px-4 rounded-xl border border-gold-500/40 text-gold-300 hover:bg-gold-500/10 text-xs uppercase tracking-widest font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <span>View Specs & Photos</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onBookRoom(room.name)}
                    className="py-2.5 px-5 rounded-xl bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold text-xs uppercase tracking-widest shadow-md transition-all"
                  >
                    Book
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
