'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';

const FB_URL = 'https://www.facebook.com/BrightonRoadLandscaping';
const IG_URL = 'https://www.instagram.com/brightonroadlandscaping/';

const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Reviews', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
];

function PhoneIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

// One header for every page, one fixed size (nothing resizes while you scroll).
// Homepage: it floats over the hero video, whose own big logo is the one you see;
// once the hero is half scrolled away the bar turns solid and its logo fades in.
// Everywhere else it is solid and sticky. Phones: call left, logo centered, menu right.
// No backdrop blur: blurring over a playing video costs every frame on a phone.
export default function Header() {
  const overlay = usePathname() === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overlay) { setScrolled(false); return; }
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overlay]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const solid = !overlay || scrolled || menuOpen;
  const position = overlay ? 'fixed' : 'sticky';
  // Full class names only: Tailwind cannot see classes stitched together at runtime.
  const skin = solid ? 'bg-[#0b4228] shadow-xl' : 'bg-gradient-to-b from-black/60 to-transparent';
  const logoShown = solid;

  return (
    <header className={`${position} top-0 inset-x-0 z-50 py-2.5 md:py-4 transition-[background-color,box-shadow] duration-300 ${skin}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-[44px_1fr_44px] items-center md:flex md:gap-4">
        {/* Phones: call, left */}
        <a href="tel:4845351936" aria-label="Call (484) 535-1936" className="md:hidden w-11 h-11 rounded-full bg-[#16a34a] active:bg-[#138a3e] flex items-center justify-center text-white shadow-lg">
          <PhoneIcon />
        </a>

        {/* Logo: centered on phones, left on desktop */}
        <Link href="/" aria-label="Brighton Road Landscaping, home" aria-hidden={!logoShown} tabIndex={logoShown ? undefined : -1} className={`justify-self-center md:shrink-0 transition-opacity duration-300 ${logoShown ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setMenuOpen(false)}>
          <Image src="/images/brighton-badge-white.png" alt="Brighton Road Landscaping" width={434} height={256} priority className="w-[120px] md:w-[136px] lg:w-[160px] h-auto drop-shadow-xl" />
        </Link>

        {/* Desktop: nav links, centered */}
        <nav className="hidden md:flex flex-1 items-center justify-center gap-5 lg:gap-9 font-display tracking-wide">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="py-2 text-xl lg:text-2xl text-white hover:text-green-300 transition-colors drop-shadow-lg">{l.label}</Link>
          ))}
        </nav>

        {/* Desktop: socials + quote, right (socials from lg up: on a tablet they push the quote button off the edge, and the footer has them) */}
        <div className="hidden md:flex items-center gap-3 lg:gap-4 shrink-0">
          <div className="hidden lg:flex items-center gap-2.5">
            <a href={FB_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/15 hover:bg-green-500 flex items-center justify-center text-white transition"><FaFacebookF className="w-4 h-4" /></a>
            <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/15 hover:bg-green-500 flex items-center justify-center text-white transition"><FaInstagram className="w-4 h-4" /></a>
          </div>
          <Link href="/quote" className="bg-green-600 hover:bg-green-500 text-white px-5 lg:px-6 py-2.5 rounded-full font-semibold text-base lg:text-lg shadow-xl transition whitespace-nowrap">Get a Quote</Link>
        </div>

        {/* Phones: menu, right */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          className="md:hidden justify-self-end w-11 h-11 -mr-1 flex items-center justify-center text-white"
        >
          {menuOpen ? (
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
          ) : (
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          )}
        </button>
      </div>

      {/* Phones: menu */}
      {menuOpen && (
        <div id="site-menu" className="md:hidden border-t border-white/10 mt-2.5 px-6 pt-3 pb-6">
          <nav className="flex flex-col items-center font-display text-white text-2xl">
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="w-full text-center py-2.5 active:text-green-300">{l.label}</Link>
            ))}
          </nav>
          <Link href="/quote" onClick={() => setMenuOpen(false)} className="mt-4 w-full flex items-center justify-center bg-green-600 active:bg-green-500 text-white py-3 rounded-full font-semibold text-lg shadow-xl">Get a Free Quote</Link>
          <div className="flex items-center justify-center gap-4 mt-5">
            <a href={FB_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-white"><FaFacebookF className="w-4 h-4" /></a>
            <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-white"><FaInstagram className="w-4 h-4" /></a>
            <a href="tel:4845351936" aria-label="Call (484) 535-1936" className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-white"><PhoneIcon className="w-4 h-4" /></a>
          </div>
        </div>
      )}
    </header>
  );
}
