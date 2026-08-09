'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HotelIntro from '@/components/HotelIntro';
import Rooms from '@/components/Rooms';
import Amenities from '@/components/Amenities';
import HaridwarExperience from '@/components/HaridwarExperience';
import Gallery from '@/components/Gallery';
import Dining from '@/components/Dining';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import LocationSection from '@/components/LocationSection';
import BookingCTA from '@/components/BookingCTA';
import Footer from '@/components/Footer';

import BookingModal from '@/components/BookingModal';
import RoomModal from '@/components/RoomModal';
import LightboxModal from '@/components/LightboxModal';
import AttractionsModal from '@/components/AttractionsModal';

import { Room } from '@/data/rooms';
import { GalleryItem, galleryData } from '@/data/gallery';

export default function HomeClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingInitialRoom, setBookingInitialRoom] = useState<string | undefined>(undefined);
  
  const [selectedRoomDetails, setSelectedRoomDetails] = useState<Room | null>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [attractionsOpen, setAttractionsOpen] = useState(false);

  const handleOpenBooking = (roomName?: string) => {
    setBookingInitialRoom(roomName);
    setBookingOpen(true);
  };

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
    <main className="min-h-screen bg-ivory-50 text-charcoal-900 font-sans relative selection:bg-gold-500 selection:text-white">
      {/* Fixed Sticky/Transparent Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Hero Section — The WOW Moment */}
      <Hero onOpenBooking={() => handleOpenBooking()} />

      {/* Hotel Introduction */}
      <HotelIntro onExploreClick={() => {}} />

      {/* Rooms & Suites */}
      <Rooms
        onSelectRoom={(room) => setSelectedRoomDetails(room)}
        onBookRoom={(roomName) => handleOpenBooking(roomName)}
      />

      {/* Amenities Grid */}
      <Amenities />

      {/* Haridwar Destination Experience */}
      <HaridwarExperience onOpenAttractions={() => setAttractionsOpen(true)} />

      {/* Gallery Showcase */}
      <Gallery onOpenLightbox={(item) => setLightboxItem(item)} />

      {/* Dining Section */}
      <Dining onOpenBooking={() => handleOpenBooking()} />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Testimonials */}
      <Testimonials />

      {/* Location & Gateway */}
      <LocationSection />

      {/* Dramatic Full-Width Booking CTA */}
      <BookingCTA onOpenBooking={() => handleOpenBooking()} />

      {/* Footer */}
      <Footer />

      {/* Modals & Popups */}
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

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onSelectNext={handleLightboxNext}
        onSelectPrev={handleLightboxPrev}
      />

      <AttractionsModal
        isOpen={attractionsOpen}
        onClose={() => setAttractionsOpen(false)}
      />
    </main>
  );
}
