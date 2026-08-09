'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, CheckCircle2, Phone, Mail, User } from 'lucide-react';
import { roomsData } from '@/data/rooms';
import { hotelInfo } from '@/data/hotelInfo';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRoom?: string;
}

export default function BookingModal({ isOpen, onClose, initialRoom }: BookingModalProps) {
  const [selectedRoom, setSelectedRoom] = useState(initialRoom || roomsData[0].name);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Adults');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialRoom) {
      setSelectedRoom(initialRoom);
    }
  }, [initialRoom]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-charcoal-950/80 backdrop-blur-md">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-2xl bg-charcoal-900 border border-gold-500/30 rounded-3xl shadow-2xl overflow-hidden text-white my-8"
        >
          {/* Header Bar */}
          <div className="p-6 bg-charcoal-950 border-b border-charcoal-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-sans font-semibold">
                RESERVATION & INQUIRY
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                Book Your Royal Stay
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-charcoal-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Form Body or Success State */}
          <div className="p-6 sm:p-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-5"
              >
                <div className="w-16 h-16 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center mx-auto border border-gold-500/40">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <h4 className="font-serif text-2xl font-bold text-white">
                  Reservation Inquiry Submitted
                </h4>

                <p className="font-sans text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-gold-300 font-semibold">{name || 'Valued Guest'}</span>! Our front desk team will contact you shortly to confirm availability for <span className="text-gold-300">{selectedRoom}</span>.
                </p>

                <div className="p-4 rounded-xl glass-dark border border-gold-500/20 text-xs text-gray-400 max-w-sm mx-auto space-y-1">
                  <p>Helpline: <span className="text-white font-semibold">{hotelInfo.contact.phone}</span></p>
                  <p>Location: <span className="text-white font-semibold">{hotelInfo.contact.city}, Uttarakhand</span></p>
                </div>

                <button
                  onClick={handleReset}
                  className="px-8 py-3 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold uppercase tracking-widest text-xs rounded-full shadow-lg transition-all"
                >
                  Done
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Room Selection Dropdown */}
                <div className="space-y-2">
                  <label className="text-xs font-sans font-bold uppercase tracking-wider text-gold-300">
                    Select Accommodations
                  </label>
                  <select
                    value={selectedRoom}
                    onChange={(e) => setSelectedRoom(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-charcoal-950 border border-charcoal-700 text-gray-200 text-sm focus:border-gold-500 focus:outline-none"
                  >
                    {roomsData.map((room) => (
                      <option key={room.id} value={room.name}>
                        {room.name} — ({room.capacity})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dates Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-sans font-bold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gold-400" />
                      <span>Check-In Date</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-charcoal-950 border border-charcoal-700 text-gray-200 text-sm focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-sans font-bold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gold-400" />
                      <span>Check-Out Date</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-charcoal-950 border border-charcoal-700 text-gray-200 text-sm focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Guest Count */}
                <div className="space-y-2">
                  <label className="text-xs font-sans font-bold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-gold-400" />
                    <span>Guests Count</span>
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-charcoal-950 border border-charcoal-700 text-gray-200 text-sm focus:border-gold-500 focus:outline-none"
                  >
                    <option value="1 Adult">1 Adult</option>
                    <option value="2 Adults">2 Adults</option>
                    <option value="2 Adults + 1 Child">2 Adults + 1 Child</option>
                    <option value="4 Adults (Family Suite)">4 Adults (Family Suite)</option>
                    <option value="5+ Group Stay">5+ Group Stay</option>
                  </select>
                </div>

                {/* Personal Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-sans font-bold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-gold-400" />
                      <span>Full Name</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-charcoal-950 border border-charcoal-700 text-gray-200 text-sm focus:border-gold-500 focus:outline-none placeholder:text-gray-600"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-sans font-bold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-gold-400" />
                      <span>Phone / WhatsApp</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-charcoal-950 border border-charcoal-700 text-gray-200 text-sm focus:border-gold-500 focus:outline-none placeholder:text-gray-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-sans font-bold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-gold-400" />
                    <span>Email Address</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-charcoal-950 border border-charcoal-700 text-gray-200 text-sm focus:border-gold-500 focus:outline-none placeholder:text-gray-600"
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold uppercase tracking-widest text-xs rounded-xl shadow-xl transition-all"
                >
                  Send Booking Inquiry
                </button>
              </form>
            )}
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
