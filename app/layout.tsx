import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { hotelInfo } from '@/data/hotelInfo';
import HotelSchema from '@/components/HotelSchema';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hotelroyalgangapalace.com'),
  title: `${hotelInfo.name} — ${hotelInfo.tagline}`,
  description: hotelInfo.subTagline,
  keywords: [
    'Hotel Royal Ganga Palace',
    'Haridwar Hotel',
    'Luxury Stay Haridwar',
    'Ganga Ghat Hotel Haridwar',
    'Hotel near Har Ki Pauri',
    'Haridwar Accommodation',
    'Spiritual Hotel Uttarakhand'
  ],
  authors: [{ name: 'Hotel Royal Ganga Palace' }],
  openGraph: {
    title: `${hotelInfo.name} — ${hotelInfo.tagline}`,
    description: hotelInfo.subTagline,
    url: 'https://hotelroyalgangapalace.com',
    siteName: hotelInfo.name,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
        width: 1200,
        height: 630,
        alt: hotelInfo.name,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <head>
        <HotelSchema />
      </head>
      <body className="font-sans antialiased text-charcoal-800 bg-ivory-50 selection:bg-gold-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
