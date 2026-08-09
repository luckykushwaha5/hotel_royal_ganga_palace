'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PageBanner from '@/components/PageBanner';
import HotelIntro from '@/components/HotelIntro';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import BookingCTA from '@/components/BookingCTA';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';

export default function AboutClient() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <main className="min-h-screen bg-ivory-50 text-charcoal-900 font-sans relative">
      <Navbar onOpenBooking={() => setBookingOpen(true)} />
      
      <PageBanner
        eyebrow="HOTEL STORY & HERITAGE"
        title="About Royal Ganga Palace"
        subtitle="Where Indian warmth, comfort, and traditional hospitality welcome pilgrims and families in Haridwar."
        bgImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=90"
      />

      <HotelIntro onExploreClick={() => setBookingOpen(true)} />
      
      <WhyChooseUs />

      <Testimonials />

      <BookingCTA onOpenBooking={() => setBookingOpen(true)} />

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </main>
  );
}
