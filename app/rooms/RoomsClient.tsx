'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PageBanner from '@/components/PageBanner';
import Rooms from '@/components/Rooms';
import BookingCTA from '@/components/BookingCTA';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import RoomModal from '@/components/RoomModal';
import { Room } from '@/data/rooms';

export default function RoomsClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingInitialRoom, setBookingInitialRoom] = useState<string | undefined>(undefined);
  const [selectedRoomDetails, setSelectedRoomDetails] = useState<Room | null>(null);

  const handleOpenBooking = (roomName?: string) => {
    setBookingInitialRoom(roomName);
    setBookingOpen(true);
  };

  return (
    <main className="min-h-screen bg-ivory-50 text-charcoal-900 font-sans relative">
      <Navbar onOpenBooking={handleOpenBooking} />

      <PageBanner
        eyebrow="ACCOMMODATIONS & SUITES"
        title="Rooms & Suites"
        subtitle="Explore our Deluxe, Premium, Family Suite, and Royal Ganga Suite options designed for serene relaxation."
        bgImage="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=2000&q=90"
      />

      <Rooms
        onSelectRoom={(room) => setSelectedRoomDetails(room)}
        onBookRoom={(roomName) => handleOpenBooking(roomName)}
      />

      <BookingCTA onOpenBooking={() => handleOpenBooking()} />

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialRoom={bookingInitialRoom}
      />

      <RoomModal
        room={selectedRoomDetails}
        onClose={() => setSelectedRoomDetails(null)}
        onBookNow={(roomName) => handleOpenBooking(roomName)}
      />
    </main>
  );
}
