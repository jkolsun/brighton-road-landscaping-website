'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Phones: one full-screen crew reel (phones are portrait, like the footage).
// Tablets and up: one wide photo per service, fading from one to the next, with
// the service names along the bottom (the footage is all vertical, so a single
// wide video would be soft; the photos are full-resolution).
const SLIDES = [
  { name: 'Landscape Design', href: '/services/landscape-design', img: '/images/hero/landscape-design.jpg' },
  { name: 'Hardscaping', href: '/services/hardscaping', img: '/images/hero/hardscaping.jpg' },
  { name: 'Concrete & Masonry', href: '/services/concrete-masonry', img: '/images/hero/concrete-masonry.jpg' },
  { name: 'Seasonal Cleanups', href: '/services/seasonal-cleanups', img: '/images/hero/seasonal-cleanups.jpg' },
];
const HOLD_MS = 6000;
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

export default function HeroReel({ children }: { children: React.ReactNode }) {
  // Nothing moves until we know the screen size, so a phone never downloads the
  // desktop photos and a desktop never downloads the phone reel. Reduced motion
  // and data saver keep the first still and never rotate.
  const [mode, setMode] = useState<'still' | 'mobile' | 'desktop'>('still');
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const pick = () => setMode(mq.matches ? 'desktop' : 'mobile');
    pick();
    mq.addEventListener('change', pick);
    return () => mq.removeEventListener('change', pick);
  }, []);

  useEffect(() => {
    if (mode !== 'desktop') return;
    const t = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), HOLD_MS);
    return () => clearInterval(t);
  }, [mode]);

  return (
    <section className="relative h-[100svh] min-h-[520px] md:min-h-[600px] w-full overflow-hidden bg-[#0b2a1a]">
      {/* Phones */}
      <div className="absolute inset-0 md:hidden">
        <picture>
          <source media="(min-width: 768px)" srcSet={BLANK} />
          <img src="/media/hero-mobile.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" {...{ fetchpriority: 'high' }} />
        </picture>
        {mode === 'mobile' && (
          <video className="absolute inset-0 w-full h-full object-cover" src="/media/hero-mobile.mp4" poster="/media/hero-mobile.jpg" autoPlay muted loop playsInline aria-hidden />
        )}
      </div>

      {/* Tablets and up: every photo is stacked once and only its opacity changes, so nothing remounts. */}
      <div className="absolute inset-0 hidden md:block" aria-hidden>
        {SLIDES.map((s, i) => (
          <div
            key={s.img}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1600ms] ease-in-out ${i === active ? 'opacity-100' : 'opacity-0'}`}
            style={i === 0 || mode === 'desktop' ? { backgroundImage: `url(${s.img})` } : undefined}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/80" />
      <div className="relative z-10 h-full">{children}</div>

      {/* The service on screen, and a way to each one */}
      <nav aria-label="Our services" className="hidden md:flex absolute z-10 bottom-7 inset-x-0 justify-center gap-x-8 lg:gap-x-12 pl-6 pr-24 lg:px-24">
        {SLIDES.map((s, i) => (
          <Link key={s.href} href={s.href} className={`group py-2 text-[15px] lg:text-base font-semibold tracking-wide transition-colors ${i === active ? 'text-white' : 'text-white/55 hover:text-white/90'}`}>
            <span className="block h-[2px] mb-2.5 bg-white/25 overflow-hidden rounded-full">
              <span className={`block h-full bg-white origin-left ${i === active ? (mode === 'desktop' ? 'animate-[hero-progress_6000ms_linear_forwards]' : 'scale-x-100') : 'scale-x-0'}`} />
            </span>
            {s.name}
          </Link>
        ))}
      </nav>
    </section>
  );
}
