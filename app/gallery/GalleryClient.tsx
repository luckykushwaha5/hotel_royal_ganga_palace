'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PageBanner from '@/components/PageBanner';
import Gallery from '@/components/Gallery';
import LightboxModal from '@/components/LightboxModal';
import BookingCTA from '@/components/BookingCTA';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import { GalleryItem, galleryData } from '@/data/gallery';

export default function GalleryClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const handleLightboxNext = () => {
    if (!lightboxItem) return;
    const currIdx = galleryData.findIndex((g) => g.id === lightboxItem.id);
    const nextIdx = (currIdx + 1) % galleryData.length;
    setLightboxItem(galleryData[nextIdx]);
  };

  const handleLightboxPrev = () => {
    if (!lightboxItem) return;
    const currIdx = galleryData.findIndex((g) => g.id === lightboxItem.id);
    const prevIdx = (currIdx - 1 + galleryData.length) % galleryData.length;
    setLightboxItem(galleryData[prevIdx]);
  };

  return (
    <main className="min-h-screen bg-ivory-50 text-charcoal-900 font-sans relative">
      <Navbar onOpenBooking={() => setBookingOpen(true)} />

      <PageBanner
        eyebrow="VISUAL SHOWCASE"
        title="Photo Gallery"
        subtitle="Browse through high-resolution photography showcasing our lobby, suites, dining, and Haridwar moments."
        bgImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=90"
      />

      <Gallery onOpenLightbox={(item) => setLightboxItem(item)} />

      <BookingCTA onOpenBooking={() => setBookingOpen(true)} />

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onSelectNext={handleLightboxNext}
        onSelectPrev={handleLightboxPrev}
      />
    </main>
  );
}
