'use client';

import Link from 'next/link';
import { ArrowUp, MapPin, Phone, Mail, Instagram, Facebook, Globe } from 'lucide-react';
import { hotelInfo } from '@/data/hotelInfo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal-950 text-gray-400 border-t border-gold-500/20 pt-16 pb-12 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-charcoal-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-gold-500/40 bg-charcoal-900 flex items-center justify-center text-gold-400 font-serif font-bold text-lg">
                R
              </div>
              <span className="font-serif text-xl font-bold tracking-wider text-white">
                HOTEL ROYAL GANGA PALACE
              </span>
            </Link>

            <p className="text-xs text-gray-400 leading-relaxed font-light max-w-md">
              A sanctuary of peace, warmth, and timeless Indian hospitality in the holy city of Haridwar. Ideally located for pilgrims, families, and leisure travelers visiting the sacred River Ganga.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={hotelInfo.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-charcoal-800 bg-charcoal-900 text-gray-300 hover:text-gold-400 hover:border-gold-500/40 flex items-center justify-center transition-colors"
                aria-label="Instagram Placeholder"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={hotelInfo.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-charcoal-800 bg-charcoal-900 text-gray-300 hover:text-gold-400 hover:border-gold-500/40 flex items-center justify-center transition-colors"
                aria-label="Facebook Placeholder"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={hotelInfo.social.tripadvisor}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-charcoal-800 bg-charcoal-900 text-gray-300 hover:text-gold-400 hover:border-gold-500/40 flex items-center justify-center transition-colors"
                aria-label="TripAdvisor Placeholder"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-bold text-gold-300 uppercase tracking-widest">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-gold-400 transition-colors">About Royal Ganga Palace</Link>
              </li>
              <li>
                <Link href="/rooms" className="hover:text-gold-400 transition-colors">Rooms & Suites</Link>
              </li>
              <li>
                <Link href="/amenities" className="hover:text-gold-400 transition-colors">Hotel Facilities & Amenities</Link>
              </li>
              <li>
                <Link href="/haridwar" className="hover:text-gold-400 transition-colors">Haridwar Experience Guide</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold-400 transition-colors">Photo Gallery Showcase</Link>
              </li>
              <li>
                <Link href="/dining" className="hover:text-gold-400 transition-colors">Pure Veg In-House Dining</Link>
              </li>
              <li>
                <Link href="/location" className="hover:text-gold-400 transition-colors">Location & Directions</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-bold text-gold-300 uppercase tracking-widest">
              Contact & Address
            </h4>
            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>{hotelInfo.contact.address}, Haridwar, Uttarakhand</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span>{hotelInfo.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>{hotelInfo.contact.email}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-400">
          <p>© {new Date().getFullYear()} Hotel Royal Ganga Palace, Haridwar. All Rights Reserved.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors focus:outline-none"
          >
            <span>Back to Top</span>
            <div className="w-7 h-7 rounded-full bg-charcoal-900 border border-gold-500/30 flex items-center justify-center">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}
