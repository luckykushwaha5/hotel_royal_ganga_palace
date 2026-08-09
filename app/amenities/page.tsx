import type { Metadata } from 'next';
import AmenitiesClient from './AmenitiesClient';

export const metadata: Metadata = {
  title: 'Amenities & Facilities — Hotel Royal Ganga Palace, Haridwar',
  description: 'Discover world-class amenities at Hotel Royal Ganga Palace: 24/7 reception, high-speed Wi-Fi, pure veg dining, parking, and temple tour assistance.',
  keywords: [
    'Hotel Amenities Haridwar',
    'Hotel Facilities Haridwar',
    'Hotel Royal Ganga Palace Amenities',
    'Hotel with Parking Haridwar'
  ],
  alternates: {
    canonical: 'https://hotelroyalgangapalace.com/amenities',
  },
  openGraph: {
    title: 'Amenities & Facilities — Hotel Royal Ganga Palace, Haridwar',
    description: 'Thoughtful features for pilgrims, families, and tour groups visiting Haridwar.',
    url: 'https://hotelroyalgangapalace.com/amenities',
  },
};

export default function AmenitiesPage() {
  return <AmenitiesClient />;
}
