import type { Metadata } from 'next';
import GalleryClient from './GalleryClient';

export const metadata: Metadata = {
  title: 'Photo Gallery — Hotel Royal Ganga Palace, Haridwar',
  description: 'View photos of rooms, suites, lobby, dining, and Haridwar spiritual views at Hotel Royal Ganga Palace.',
  keywords: [
    'Hotel Royal Ganga Palace Photos',
    'Haridwar Hotel Gallery',
    'Hotel Rooms Pictures Haridwar'
  ],
  alternates: {
    canonical: 'https://hotelroyalgangapalace.com/gallery',
  },
  openGraph: {
    title: 'Photo Gallery — Hotel Royal Ganga Palace, Haridwar',
    description: 'High-resolution photo gallery showcasing rooms, dining, and hotel ambiance.',
    url: 'https://hotelroyalgangapalace.com/gallery',
  },
};

export default function GalleryPage() {
  return <GalleryClient />;
}
