import type { Metadata } from 'next';
import RoomsClient from './RoomsClient';

export const metadata: Metadata = {
  title: 'Rooms & Suites — Deluxe Rooms, Family Suites in Haridwar | Royal Ganga Palace',
  description: 'Book Deluxe Rooms, Premium Rooms, Family Suites, and Royal Ganga Suites in Haridwar with air conditioning, high-speed Wi-Fi, and 24/7 service.',
  keywords: [
    'Haridwar Hotel Rooms',
    'Family Suites Haridwar',
    'Deluxe Room Haridwar',
    'Hotel Royal Ganga Palace Rooms',
    'AC Hotel Room Booking Haridwar'
  ],
  alternates: {
    canonical: 'https://hotelroyalgangapalace.com/rooms',
  },
  openGraph: {
    title: 'Rooms & Suites — Hotel Royal Ganga Palace, Haridwar',
    description: 'Explore serene accommodations designed for pilgrims, couples, and family vacations.',
    url: 'https://hotelroyalgangapalace.com/rooms',
  },
};

export default function RoomsPage() {
  return <RoomsClient />;
}
