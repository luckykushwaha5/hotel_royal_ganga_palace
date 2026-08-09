'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PageBanner from '@/components/PageBanner';
import Amenities from '@/components/Amenities';
import BookingCTA from '@/components/BookingCTA';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';

export default function AmenitiesClient() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <main className="min-h-screen bg-ivory-50 text-charcoal-900 font-sans relative">
      <Navbar onOpenBooking={() => setBookingOpen(true)} />

      <PageBanner
        eyebrow="FACILITIES & SERVICES"
        title="Hotel Facilities & Amenities"
        subtitle="Thoughtful features including 24/7 reception, pure vegetarian dining, high-speed Wi-Fi, and travel guidance."
        bgImage="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2000&q=90"
      />

      <Amenities />

      <BookingCTA onOpenBooking={() => setBookingOpen(true)} />

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </main>
  );
}
