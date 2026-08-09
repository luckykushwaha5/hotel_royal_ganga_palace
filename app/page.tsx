import type { Metadata } from 'next';
import HomeClient from './HomeClient';
import { hotelInfo } from '@/data/hotelInfo';

export const metadata: Metadata = {
  title: `${hotelInfo.name} — Luxury Stay near Har Ki Pauri, Haridwar`,
  description: `${hotelInfo.subTagline} Book luxury rooms, family suites, and pure vegetarian dining in Haridwar, Uttarakhand.`,
  keywords: [
    'Hotel Royal Ganga Palace',
    'Hotel in Haridwar',
    'Luxury Hotel Haridwar',
    'Hotel near Har Ki Pauri',
    'Haridwar Hotel Booking',
    'Family Hotel Haridwar',
    'Hotel near Ganga Ghat',
    'Pure Veg Hotel Haridwar'
  ],
  alternates: {
    canonical: 'https://hotelroyalgangapalace.com',
  },
  openGraph: {
    title: `${hotelInfo.name} — A Royal Stay by the Sacred Ganga`,
    description: hotelInfo.subTagline,
    url: 'https://hotelroyalgangapalace.com',
    siteName: hotelInfo.name,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85',
        width: 1200,
        height: 630,
        alt: hotelInfo.name,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Home() {
  return <HomeClient />;
}
