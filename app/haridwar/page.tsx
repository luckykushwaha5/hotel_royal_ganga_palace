import type { Metadata } from 'next';
import HaridwarClient from './HaridwarClient';

export const metadata: Metadata = {
  title: 'Haridwar Soul Guide — Har Ki Pauri, Ganga Aarti & Temples | Royal Ganga Palace',
  description: 'Explore Haridwar pilgrimage highlights: Har Ki Pauri evening Ganga Aarti, Mansa Devi, Chandi Devi temples, and sacred dips with Hotel Royal Ganga Palace.',
  keywords: [
    'Haridwar Soul Guide',
    'Har Ki Pauri Ganga Aarti',
    'Haridwar Temple Guide',
    'Things to do in Haridwar',
    'Hotel Royal Ganga Palace Haridwar'
  ],
  alternates: {
    canonical: 'https://hotelroyalgangapalace.com/haridwar',
  },
  openGraph: {
    title: 'Haridwar Soul Guide — Hotel Royal Ganga Palace',
    description: 'Immerse in the spiritual character of Haridwar with local guidance.',
    url: 'https://hotelroyalgangapalace.com/haridwar',
  },
};

export default function HaridwarSoulPage() {
  return <HaridwarClient />;
}
