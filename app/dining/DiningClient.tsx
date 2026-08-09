'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PageBanner from '@/components/PageBanner';
import Dining from '@/components/Dining';
import BookingCTA from '@/components/BookingCTA';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';

export default function DiningClient() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <main className="min-h-screen bg-ivory-50 text-charcoal-900 font-sans relative">
      <Navbar onOpenBooking={() => setBookingOpen(true)} />

      <PageBanner
        eyebrow="CULINARY EXPERIENCE"
        title="Pure Vegetarian Dining"
        subtitle="Wholesome North Indian vegetarian dishes cooked fresh for families, pilgrims, and guests."
        bgImage="https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=2000&q=90"
      />

      <Dining onOpenBooking={() => setBookingOpen(true)} />

      <BookingCTA onOpenBooking={() => setBookingOpen(true)} />

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </main>
  );
}
