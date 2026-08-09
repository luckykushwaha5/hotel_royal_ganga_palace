import type { Metadata } from 'next';
import LocationClient from './LocationClient';

export const metadata: Metadata = {
  title: 'Location & Map — Hotel Royal Ganga Palace, Haridwar',
  description: 'Find Hotel Royal Ganga Palace in Haridwar. View Google Maps directions, phone contacts, address, and proximity to Railway Station and Har Ki Pauri.',
  keywords: [
    'Hotel Royal Ganga Palace Location',
    'Haridwar Hotel Address',
    'Hotel near Haridwar Railway Station',
    'Hotel near Ganga Ghat Haridwar'
  ],
  alternates: {
    canonical: 'https://hotelroyalgangapalace.com/location',
  },
  openGraph: {
    title: 'Location & Map — Hotel Royal Ganga Palace, Haridwar',
    description: 'Convenient access to Ganga Ghats, Railway Station, and temple shrines.',
    url: 'https://hotelroyalgangapalace.com/location',
  },
};

export default function LocationPage() {
  return <LocationClient />;
}
