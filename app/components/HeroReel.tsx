'use client';

import { useEffect, useState } from 'react';

// Desktop: three of the crew's own job-site reels side by side.
// Phones: one full-screen reel (phones are portrait, like the footage).
const COLUMNS = ['hero-a', 'hero-b', 'hero-c'];
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

export default function HeroReel({ children }: { children: React.ReactNode }) {
  // Video only mounts after we know the screen size, so a phone never
  // downloads the desktop reels (and vice versa). Reduced motion and
  // data saver keep the still frames.
  const [mode, setMode] = useState<'still' | 'mobile' | 'desktop'>('still');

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

      {/* Tablets and up */}
      <div className="absolute inset-0 hidden md:grid grid-cols-3 gap-[3px] bg-black">
        {COLUMNS.map((c) => (
          <div key={c} className="relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url(/media/${c}.jpg)` }}>
            {mode === 'desktop' && (
              <video className="absolute inset-0 w-full h-full object-cover" src={`/media/${c}.mp4`} poster={`/media/${c}.jpg`} autoPlay muted loop playsInline aria-hidden />
            )}
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/50" />
      <div className="relative z-10 h-full">{children}</div>
    </section>
  );
}
