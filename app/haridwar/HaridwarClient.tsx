'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PageBanner from '@/components/PageBanner';
import HaridwarExperience from '@/components/HaridwarExperience';
import AttractionsModal from '@/components/AttractionsModal';
import BookingCTA from '@/components/BookingCTA';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';

export default function HaridwarClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [attractionsOpen, setAttractionsOpen] = useState(false);

  return (
    <main className="min-h-screen bg-ivory-50 text-charcoal-900 font-sans relative">
      <Navbar onOpenBooking={() => setBookingOpen(true)} />

      <PageBanner
        eyebrow="SPIRITUAL DESTINATION"
        title="Experience Haridwar Soul"
        subtitle="Immerse yourself in the sacred atmosphere of Har Ki Pauri, evening Ganga Aarti, and ancient hilltop temples."
        bgImage="https://images.unsplash.com/photo-1609946782912-6738b556b627?auto=format&fit=crop&w=2000&q=90"
      />

      <HaridwarExperience onOpenAttractions={() => setAttractionsOpen(true)} />

      <BookingCTA onOpenBooking={() => setBookingOpen(true)} />

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />

      <AttractionsModal
        isOpen={attractionsOpen}
        onClose={() => setAttractionsOpen(false)}
      />
    </main>
  );
}
