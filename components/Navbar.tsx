'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, Phone, MapPin } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (roomType?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Rooms & Suites', href: '/rooms' },
    { name: 'Amenities', href: '/amenities' },
    { name: 'Haridwar Soul', href: '/haridwar' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Dining', href: '/dining' },
    { name: 'Location', href: '/location' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-charcoal-950/90 backdrop-blur-md py-3 sm:py-4 shadow-2xl border-b border-gold-500/10'
            : 'bg-transparent py-4 sm:py-7 border-b border-transparent'
        }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 relative flex items-center justify-between min-h-[52px] sm:min-h-[56px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 shrink min-w-0 group focus:outline-none z-10 pr-2">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full border border-gold-500/50 bg-charcoal-900/90 flex items-center justify-center text-gold-400 font-serif text-lg sm:text-2xl font-bold shadow-md group-hover:border-gold-400 group-hover:scale-105 transition-all shrink-0">
              R
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-xs xs:text-sm sm:text-xl xl:text-2xl font-bold tracking-wide sm:tracking-wider text-white group-hover:text-gold-300 transition-colors truncate">
                HOTEL ROYAL GANGA PALACE
              </span>
              <span className="text-[8px] xs:text-[9px] sm:text-[10px] xl:text-[11px] tracking-[0.15em] sm:tracking-[0.25em] text-gold-400/90 uppercase font-sans truncate">
                Haridwar • Uttarakhand
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Absolute Screen Center) */}
          <nav className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2 gap-4 xl:gap-7 z-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs xl:text-sm uppercase tracking-widest font-sans font-semibold text-gray-100 hover:text-gold-400 transition-colors py-2 whitespace-nowrap relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-500 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden lg:flex items-center shrink-0 z-10">
            <button
              onClick={() => onOpenBooking()}
              className="relative group overflow-hidden rounded-full bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-sans font-bold text-xs xl:text-sm uppercase tracking-widest px-7 py-3 transition-all duration-300 shadow-xl hover:shadow-gold-500/30 flex items-center gap-2.5 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Now</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-gray-200 hover:text-gold-400 p-1.5 sm:p-2 focus:outline-none z-20 shrink-0 ml-1"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7 sm:w-8 sm:h-8" /> : <Menu className="w-7 h-7 sm:w-8 sm:h-8" />}
          </button>
        </div>
      </header>

      {/* Mobile Animated Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-charcoal-950/98 backdrop-blur-2xl flex flex-col justify-between pt-20 sm:pt-24 pb-8 px-6 lg:hidden overflow-y-auto"
          >
            <div className="space-y-4 text-center mt-2 sm:mt-4">
              <div className="w-12 h-12 rounded-full border border-gold-500/50 bg-charcoal-900 flex items-center justify-center text-gold-400 font-serif text-2xl font-bold mx-auto mb-2">
                R
              </div>
              <p className="text-xs uppercase tracking-widest text-gold-400">Hotel Royal Ganga Palace</p>
              
              <div className="h-[1px] w-16 bg-gold-500/30 mx-auto my-4"></div>

              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-xl text-gray-100 hover:text-gold-400 transition-colors tracking-wide py-1"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-charcoal-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 bg-gold-500 text-charcoal-950 font-bold uppercase tracking-widest text-xs rounded-full shadow-lg flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Stay</span>
              </button>

              <div className="flex items-center justify-center gap-4 text-xs text-gray-400 pt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gold-400" /> Haridwar, UK
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-gold-400" /> [Front Desk]
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
