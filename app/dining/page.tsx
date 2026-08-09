import type { Metadata } from 'next';
import DiningClient from './DiningClient';

export const metadata: Metadata = {
  title: 'Pure Vegetarian Dining — Hotel Royal Ganga Palace, Haridwar',
  description: 'Enjoy 100% pure vegetarian North Indian dining prepared fresh for pilgrims and families at Hotel Royal Ganga Palace, Haridwar.',
  keywords: [
    'Pure Veg Dining Haridwar',
    'Vegetarian Restaurant Haridwar Hotel',
    'Hotel Royal Ganga Palace Dining',
    'North Indian Food Haridwar'
  ],
  alternates: {
    canonical: 'https://hotelroyalgangapalace.com/dining',
  },
  openGraph: {
    title: 'Pure Vegetarian Dining — Hotel Royal Ganga Palace, Haridwar',
    description: 'Wholesome North Indian vegetarian dishes cooked fresh for families and pilgrims.',
    url: 'https://hotelroyalgangapalace.com/dining',
  },
};

export default function DiningPage() {
  return <DiningClient />;
}
