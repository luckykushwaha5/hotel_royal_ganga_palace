import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About Us — Hotel Royal Ganga Palace, Haridwar',
  description: 'Learn about Hotel Royal Ganga Palace in Haridwar, offering traditional Indian warmth, modern comfort, and spiritual hospitality near the sacred Ganga.',
  keywords: [
    'About Hotel Royal Ganga Palace',
    'Haridwar Hotel Story',
    'Indian Hospitality Haridwar',
    'Family Pilgrimage Hotel'
  ],
  alternates: {
    canonical: 'https://hotelroyalgangapalace.com/about',
  },
  openGraph: {
    title: 'About Us — Hotel Royal Ganga Palace, Haridwar',
    description: 'Traditional Indian warmth and spiritual hospitality in the heart of Haridwar.',
    url: 'https://hotelroyalgangapalace.com/about',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
