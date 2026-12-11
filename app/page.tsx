'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { REVIEWS } from '@/data/reviews';
import HeroReel from '@/components/HeroReel';
import LoopVideo from '@/components/LoopVideo';

const FB_URL = 'https://www.facebook.com/BrightonRoadLandscaping';
const IG_URL = 'https://www.instagram.com/brightonroadlandscaping/';
const GOOGLE_REVIEWS_URL = 'https://share.google/5v5xiQz6FsFcyhFgh';

// Hero text: one service at a time, over the crew's job-site footage.
const SLIDES: { name: string; tagline: string }[] = [
  { name: 'Landscape Design & Build', tagline: 'Custom landscapes, designed and installed for your property.' },
  { name: 'Hardscaping', tagline: 'Paver patios, walkways, and stonework built to last.' },
  { name: 'Mulch & Garden Beds', tagline: 'Crisp, fresh beds that make the whole yard pop.' },
  { name: 'Commercial Snow Removal', tagline: 'Plowing, salting, and sidewalk clearing that keep your property safe all winter.' },
];

// Hardscape work, each tile links to its part of the hardscaping page.
const HARDSCAPE = [
  { title: 'Paver Patios', href: '/services/hardscaping#patios', img: '/images/work/patio-gray-seat-wall-steps.jpg', alt: 'Gray paver patio with a seat wall and built-in steps' },
  { title: 'Walkways', href: '/services/hardscaping#walkways', img: '/images/work/walkway-curved-pavers.jpg', alt: 'Curved paver walkway with a dark border, freshly finished' },
  { title: 'Retaining Walls', href: '/services/hardscaping#retaining-walls', img: '/images/work/retaining-wall-arborvitae.jpg', alt: 'Stone retaining wall with a new row of arborvitae behind it' },
  { title: 'Steps & Natural Stone', href: '/services/hardscaping#steps', img: '/images/work/walkway-flagstone-steps.jpg', alt: 'Curved flagstone walkway with wide stone steps' },
];

// One patio, filmed by the crew from dig-out to finished (November 2026).
const BUILD = [
  { title: 'Dig out and grade', text: 'The old ground comes out and the area is graded and leveled.', clip: 'build-1-dig' },
  { title: 'Base and compaction', text: 'Crushed stone goes down and is packed tight with a plate compactor.', clip: 'build-2-base' },
  { title: 'Cut to fit', text: 'Edge pieces are cut on site so every border and corner fits tight.', clip: 'build-3-cut' },
  { title: 'Pavers, wall and steps', text: 'The patio, the seat wall and the built-in steps go in together.', clip: 'build-4-lay' },
  { title: 'Finished', text: 'Joints filled, surface cleaned and the beds along the wall planted.', clip: 'build-5-done' },
];

const MORE = [
  { title: 'Drainage & Grading', href: '/services/drainage', img: '/images/work/walkway-channel-drain.jpg', alt: 'Paver walkway with a channel drain along the driveway', text: 'Channel drains, French drains and regrading that move water off patios and driveways and away from the house.' },
  { title: 'Landscape Lighting', href: '/services/landscape-lighting', img: '/images/work/lighting-path-night.jpg', alt: 'Path lights glowing along a walkway and planting bed at night', text: 'Path lights along walkways and beds, and lights set into seat walls, planned along with the hardscape.' },
  { title: 'Planting & Design', href: '/services/landscape-design', img: '/images/work/planting-mums.jpg', alt: 'Bed planted with red, yellow and pink mums', text: 'Planting plans drawn before we dig, then planted by the same crew: shrubs, screens and seasonal color.' },
];

const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Reviews', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
];

// Official 4-color Google "G".
function GoogleG({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}

export default function Home() {
  const testimonialsRef = useRef(null);
  const isTestimonialsInView = useInView(testimonialsRef, { once: true });

  const faqRef = useRef(null);
  const isFAQInView = useInView(faqRef, { once: true });

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Hero service carousel (the text rotates; the video background stays)
  const [active, setActive] = useState(0);
  const n = SLIDES.length;
  const go = useCallback((d: number) => setActive((p) => (p + d + n) % n), [n]);
  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % n), 6500);
    return () => clearInterval(t);
  }, [n, active]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);
  const slide = SLIDES[active];

  // Testimonials carousel
  const [review, setReview] = useState(0);
  const rN = REVIEWS.length;
  const goReview = useCallback((d: number) => setReview((p) => (p + d + rN) % rN), [rN]);
  useEffect(() => {
    const t = setInterval(() => setReview((p) => (p + 1) % rN), 5500);
    return () => clearInterval(t);
  }, [rN]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div>
      {/* Hide the global site header on the landing page only (style unmounts on navigation away) */}
      <style>{`header.sticky{display:none!important}`}</style>

      {/* Landing navbar — centered, bigger; transparent over hero, solid green on scroll */}
      <div className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0b4228]/95 backdrop-blur shadow-xl py-3' : 'bg-gradient-to-b from-black/55 to-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center gap-4">
          {/* Logo — top left */}
          <Link href="/" aria-label="Brighton Road Landscaping" className="shrink-0">
            <Image src="/images/brighton-badge-white.png" alt="Brighton Road Landscaping" width={210} height={124} priority className={`h-auto drop-shadow-2xl transition-all duration-300 ${scrolled ? 'w-[116px] md:w-[140px]' : 'w-[128px] md:w-[180px]'}`} />
          </Link>

          {/* Desktop: centered nav links */}
          <nav className="hidden md:flex flex-1 items-center justify-center gap-6 lg:gap-9 font-display tracking-wide">
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} className="text-xl lg:text-2xl text-white hover:text-green-300 transition-colors drop-shadow-lg">{l.label}</Link>
            ))}
          </nav>

          {/* Desktop: socials + quote (right) */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4 shrink-0">
            <div className="flex items-center gap-2.5">
              <a href={FB_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="max-[374px]:hidden w-9 h-9 rounded-full bg-white/15 hover:bg-green-500 flex items-center justify-center text-white transition"><FaFacebookF className="w-4 h-4" /></a>
              <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="max-[374px]:hidden w-9 h-9 rounded-full bg-white/15 hover:bg-green-500 flex items-center justify-center text-white transition"><FaInstagram className="w-4 h-4" /></a>
            </div>
            <Link href="/quote">
              <button className="bg-green-600 hover:bg-green-500 text-white px-6 py-2.5 rounded-full font-semibold text-base lg:text-lg shadow-xl transition whitespace-nowrap">Get a Quote</button>
            </Link>
          </div>

          {/* Mobile: social + phone buttons + hamburger */}
          <div className="md:hidden ml-auto flex items-center gap-2">
            <a href={FB_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="max-[374px]:hidden w-9 h-9 rounded-full bg-white/15 hover:bg-green-500 flex items-center justify-center text-white transition"><FaFacebookF className="w-4 h-4" /></a>
            <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="max-[374px]:hidden w-9 h-9 rounded-full bg-white/15 hover:bg-green-500 flex items-center justify-center text-white transition"><FaInstagram className="w-4 h-4" /></a>
            <a href="tel:4845351936" aria-label="Call" className="w-9 h-9 rounded-full bg-[#16a34a] hover:bg-[#138a3e] flex items-center justify-center text-white transition"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" /></svg></a>
            <button onClick={() => setMenuOpen((o) => !o)} aria-label="Menu" className="text-white p-1.5 -mr-1">
              {menuOpen ? (
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              ) : (
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="md:hidden bg-[#0b4228] border-t border-white/10 px-6 py-5">
            <nav className="flex flex-col gap-3 font-display text-white text-2xl">
              {NAV.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="hover:text-green-300 transition-colors">{l.label}</Link>
              ))}
            </nav>
            <div className="flex items-center justify-center gap-3 mt-5">
              <a href={FB_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white"><FaFacebookF className="w-4 h-4" /></a>
              <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white"><FaInstagram className="w-4 h-4" /></a>
              <a href="tel:4845351936" aria-label="Call" className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" /></svg></a>
            </div>
            <Link href="/quote" onClick={() => setMenuOpen(false)}>
              <button className="w-full mt-5 bg-green-600 hover:bg-green-500 text-white py-3 rounded-full font-semibold text-lg shadow-xl">Get a Quote</button>
            </Link>
          </div>
        )}
      </div>

      {/* Hero: the crew's own job-site footage */}
      <HeroReel>
        <div className="h-full flex flex-col items-center justify-center text-center px-6 pb-16 md:pb-0">
          <motion.div key={active} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="max-w-5xl">
            <p className="text-green-300 font-semibold uppercase tracking-[0.28em] md:tracking-[0.32em] text-[11px] md:text-sm mb-3 md:mb-4 drop-shadow">Brighton Road Landscaping</p>
            <h1 className="text-white font-display leading-[0.95] text-[2.625rem] sm:text-6xl md:text-7xl lg:text-8xl drop-shadow-2xl">
              {slide.name}
              <span className="sr-only"> in Plymouth Meeting, PA: hardscaping and landscaping for Montgomery County and the Main Line</span>
            </h1>
            <p className="text-white/90 text-base sm:text-lg md:text-2xl mt-4 md:mt-6 max-w-[20rem] sm:max-w-2xl mx-auto leading-snug [text-shadow:0_1px_10px_rgba(0,0,0,0.65)]">{slide.tagline}</p>
            <div className="mt-8 md:mt-14 flex justify-center">
              <Link href="/quote" className="w-full max-w-[18rem] sm:max-w-md sm:w-auto">
                <button className="w-full bg-green-600 hover:bg-green-500 text-white px-8 sm:px-20 py-3.5 sm:py-7 rounded-xl sm:rounded-2xl font-semibold sm:font-bold text-lg sm:text-3xl tracking-tight shadow-2xl shadow-green-950/50 ring-1 ring-white/20 transition transform hover:scale-[1.03]">
                  Get a Free Quote
                </button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Desktop: arrows on the sides */}
        <button onClick={() => go(-1)} aria-label="Previous service" className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-30 w-14 h-14 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur items-center justify-center text-white transition"><ChevronLeftIcon className="w-7 h-7" /></button>
        <button onClick={() => go(1)} aria-label="Next service" className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 w-14 h-14 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur items-center justify-center text-white transition"><ChevronRightIcon className="w-7 h-7" /></button>

        {/* Dots, with arrows alongside them on phones so they never cover the copy */}
        <div className="absolute bottom-16 md:bottom-20 inset-x-0 z-30 flex items-center justify-center gap-4">
          <button onClick={() => go(-1)} aria-label="Previous service" className="md:hidden w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur flex items-center justify-center text-white transition shrink-0"><ChevronLeftIcon className="w-5 h-5" /></button>
          <div className="flex items-center justify-center gap-3">
            {SLIDES.map((s, idx) => (
              <button key={s.name} onClick={() => setActive(idx)} aria-label={`Go to ${s.name}`} className={`h-2 rounded-full transition-all duration-300 ${idx === active ? 'w-9 bg-green-400' : 'w-2.5 bg-white/50 hover:bg-white/90'}`} />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next service" className="md:hidden w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur flex items-center justify-center text-white transition shrink-0"><ChevronRightIcon className="w-5 h-5" /></button>
        </div>
        <div className="absolute bottom-5 md:bottom-6 inset-x-0 z-30 flex justify-center pointer-events-none">
          <span className="text-white/70 text-xs tracking-[0.3em] uppercase animate-bounce">Scroll ↓</span>
        </div>
      </HeroReel>

      {/* Who we are */}
      <section className="bg-white">
        <div className="grid md:grid-cols-2">
          <div className="flex items-center p-6 py-12 md:p-12 lg:p-20">
            <div>
              <h2 className="text-4xl md:text-6xl font-display text-gray-900 leading-[0.95] mb-6">
                One crew, from the first shovel to the last stone
              </h2>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-5 max-w-xl">
                Brighton Road Landscaping is based in Plymouth Meeting and builds patios, walkways, retaining walls,
                drainage and lighting for homes in King of Prussia, Blue Bell, Conshohocken, Wayne, Bryn Mawr, Ardmore
                and across the Main Line.
              </p>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 max-w-xl">
                We dig it out, grade it, compact the base and set every piece ourselves, so the part you never see is
                built as carefully as the part you do.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-4 max-w-md sm:max-w-none">
                <Link href="/quote">
                  <button className="w-full sm:w-auto bg-green-700 hover:bg-green-600 text-white px-4 sm:px-8 py-3 rounded-lg font-semibold text-base md:text-lg transition-colors">
                    Get a Free Quote
                  </button>
                </Link>
                <Link href="/about">
                  <button className="w-full sm:w-auto border-2 border-green-700 text-green-700 hover:bg-green-50 px-4 sm:px-8 py-[10px] rounded-lg font-semibold text-base md:text-lg transition-colors">
                    About Us
                  </button>
                </Link>
              </div>
            </div>
          </div>
          <div className="relative h-[420px] md:h-auto md:min-h-[680px]">
            <Image src="/images/work/crew-team.jpg" alt="The Brighton Road Landscaping crew in front of the company banner" fill className="object-cover object-top" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Hardscaping: the four kinds of work, all our own photos */}
      <section className="bg-[#f4f3ef] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-6 md:gap-16 items-end mb-10 md:mb-14">
            <h2 className="text-5xl md:text-7xl font-display text-gray-900 leading-[0.9]">Hardscaping</h2>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-xl">
              Patios, walkways, retaining walls and steps in pavers and natural stone. Every photo and video on this
              site is our own work.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {HARDSCAPE.map((h) => (
              <Link key={h.title} href={h.href} className="group relative block aspect-[3/4] overflow-hidden rounded-md bg-gray-300">
                <Image src={h.img} alt={h.alt} fill className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" sizes="(min-width: 1024px) 25vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <h3 className="absolute left-4 right-4 bottom-4 md:left-5 md:bottom-5 font-display text-white text-2xl md:text-4xl leading-[0.95]">{h.title}</h3>
              </Link>
            ))}
          </div>
          <div className="mt-8 md:mt-10 grid grid-cols-2 gap-3 sm:flex sm:gap-4 max-w-md sm:max-w-none">
            <Link href="/services/hardscaping">
              <button className="w-full sm:w-auto bg-green-700 hover:bg-green-600 text-white px-4 sm:px-8 py-3 rounded-lg font-semibold text-base md:text-lg transition-colors">See Hardscaping</button>
            </Link>
            <Link href="/gallery">
              <button className="w-full sm:w-auto border-2 border-green-700 text-green-700 hover:bg-white px-4 sm:px-8 py-[10px] rounded-lg font-semibold text-base md:text-lg transition-colors">See All Our Work</button>
            </Link>
          </div>
        </div>
      </section>

      {/* One patio, start to finish: a real sequence, so the steps are numbered */}
      <section className="bg-green-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-6 md:gap-16 items-end mb-10 md:mb-14">
            <h2 className="text-5xl md:text-7xl font-display leading-[0.9]">One patio, start to finish</h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-xl">
              A gray paver patio with a seat wall and built-in steps, filmed by our crew on the job this November.
            </p>
          </div>
        </div>
        <ol className="flex lg:grid lg:grid-cols-5 gap-3 md:gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory px-6 lg:px-6 max-w-7xl lg:mx-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {BUILD.map((b, i) => (
            <li key={b.clip} className="snap-start shrink-0 w-[72vw] sm:w-[44vw] lg:w-auto">
              <div className="relative aspect-[9/16] overflow-hidden rounded-md bg-black/30">
                <LoopVideo src={`/media/${b.clip}.mp4`} poster={`/media/${b.clip}.jpg`} label={b.title} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="mt-4 flex gap-3">
                <span className="font-display text-3xl leading-none text-green-300 tabular-nums">{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl leading-none">{b.title}</h3>
                  <p className="text-white/75 mt-2 leading-snug">{b.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Drainage, lighting and planting */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-display text-gray-900 leading-[0.95] mb-10 md:mb-14 max-w-3xl">Drainage, lighting and planting</h2>
          <div className="grid md:grid-cols-3 gap-10 md:gap-8">
            {MORE.map((m) => (
              <Link key={m.title} href={m.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-gray-200">
                  <Image src={m.img} alt={m.alt} fill className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-gray-900 group-hover:text-green-600 transition-colors mt-5 leading-none">{m.title}</h3>
                <p className="text-gray-600 text-lg mt-3 leading-relaxed">{m.text}</p>
              </Link>
            ))}
          </div>
          <p className="mt-12 md:mt-16 pt-6 border-t border-gray-200 text-gray-700 text-lg">
            We also do{' '}
            <Link href="/services/seasonal-cleanups" className="font-semibold text-green-700 underline underline-offset-4 decoration-green-700/30 hover:decoration-green-700">spring and fall cleanups</Link>{' '}
            and{' '}
            <Link href="/services/commercial-snow-removal" className="font-semibold text-green-700 underline underline-offset-4 decoration-green-700/30 hover:decoration-green-700">commercial snow removal</Link>.
          </p>
        </div>
      </section>

      {/* TESTIMONIALS — Google reviews carousel */}
      <section className="bg-green-50 py-16 md:py-24 px-6">
        <motion.div
          ref={testimonialsRef}
          initial={{ opacity: 0, y: 24 }}
          animate={isTestimonialsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mb-3 text-gray-700 hover:text-gray-900 transition-colors" aria-label="Read our reviews on Google">
            <GoogleG className="w-6 h-6" />
            <span className="font-semibold">5.0 on Google</span>
            <span className="text-yellow-500 tracking-tight" aria-hidden>★★★★★</span>
          </a>
          <h2 className="text-4xl md:text-5xl font-display text-gray-900 mb-8 md:mb-10">What Our Clients Say</h2>

          {/* Active review — only the current one renders so it sizes to long quotes */}
          <motion.figure
            key={review}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="min-h-[13rem] md:min-h-[10rem] flex flex-col items-center justify-center"
          >
            <blockquote className="text-gray-800 text-xl md:text-2xl leading-relaxed">“{REVIEWS[review].text}”</blockquote>
            <figcaption className="mt-5 font-semibold text-green-700 text-lg">{REVIEWS[review].name}</figcaption>
          </motion.figure>

          {/* Arrows + counter, looping */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button onClick={() => goReview(-1)} aria-label="Previous review" className="w-11 h-11 rounded-full border border-green-700/30 hover:bg-white flex items-center justify-center text-green-700 transition-colors">
              <ChevronLeftIcon className="w-6 h-6" />
            </button>
            <span className="text-gray-500 font-medium tabular-nums text-sm">{review + 1} / {REVIEWS.length}</span>
            <button onClick={() => goReview(1)} aria-label="Next review" className="w-11 h-11 rounded-full border border-green-700/30 hover:bg-white flex items-center justify-center text-green-700 transition-colors">
              <ChevronRightIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 mt-8">
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-green-300 text-gray-800 font-semibold px-5 py-2.5 rounded-full transition-colors">
              <GoogleG className="w-5 h-5" />
              See all reviews on Google
            </a>
            <Link href="/testimonials" className="text-green-700 font-semibold hover:text-green-600 underline underline-offset-4 decoration-green-700/30 hover:decoration-green-600 transition-colors">
              Read all reviews
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us — photo left, plain list right */}
      <section className="bg-white">
        <div className="grid md:grid-cols-2">
          <div className="relative h-[280px] md:h-auto md:min-h-[640px]">
            <Image src="/images/work/crew-on-finished-patio.jpg" alt="Brighton Road crew standing on a paver patio they just finished" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div className="flex items-center p-6 py-10 md:p-12 lg:p-20">
            <div className="w-full">
              <h2 className="text-4xl md:text-5xl font-display text-gray-900 leading-[1.02] mb-8">
                Why Choose Brighton Road Landscaping?
              </h2>
              <dl className="divide-y divide-gray-200 border-y border-gray-200">
                {[
                  { t: 'Serving Montgomery County since 2022', d: 'A local crew working Plymouth Meeting, the Main Line and the towns around them.' },
                  { t: 'Locally owned and operated', d: 'Your neighbors, not a franchise. You deal with the people who do the work.' },
                  { t: 'A crew that knows the work', d: 'Careful, professional work and respect for your property on every job.' },
                  { t: 'Fast, reliable communication', d: 'Prompt updates, quick quotes, and we show up when we say we will.' },
                  { t: 'Free estimates', d: 'No-obligation quotes, usually within 24 hours.' },
                ].map((x) => (
                  <div key={x.t} className="py-4">
                    <dt className="font-semibold text-gray-900 text-lg md:text-xl">{x.t}</dt>
                    <dd className="text-gray-600 mt-1">{x.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>


      {/* Williamson College Partnership - FULL BLEED */}
      <section className="bg-white md:min-h-[500px]">
        <div className="grid md:grid-cols-2 h-full">
          <motion.div
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-[200px] md:h-auto md:min-h-[500px] bg-white flex items-center justify-center p-6 md:p-10 md:order-2"
          >
            <Image
              src="/logos/williamson.png"
              alt="Williamson College of Trades"
              width={400}
              height={250}
              className="object-contain w-auto h-auto max-w-[60%] max-h-[140px] md:max-w-[400px] md:max-h-[300px]"
            />
          </motion.div>

          <motion.div
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center p-6 py-10 md:p-12 lg:p-20 md:order-1"
          >
            <div>
              <h3 className="text-3xl md:text-4xl font-display text-gray-900 mb-6">
                Proud Sponsors of Williamson College of Trades Career Fair
              </h3>
              <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                Brighton Road Landscaping is committed to supporting the next generation of skilled 
                tradespeople. We're proud to sponsor the Williamson College of Trades Career Fair 
                and actively recruit talented individuals who share our passion for quality landscaping.
              </p>
              <Link href="/join">
                <button className="bg-green-700 hover:bg-green-600 text-white px-8 py-3 rounded-lg transition font-semibold">
                  Join Our Team
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bright Automations Partnership — mirrored: text left, full-teal logo panel right on desktop */}
      <section className="bg-white md:min-h-[500px]">
        <div className="grid md:grid-cols-2 h-full">
          {/* Teal logo panel — fills the whole slot edge-to-edge, fully clickable. First on mobile, left on desktop */}
          <motion.div
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-[240px] md:h-auto md:min-h-[500px] bg-[#41808f] md:order-1 overflow-hidden"
          >
            <a
              href="https://www.brightautomations.org/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bright Automations"
              className="group absolute inset-0 flex items-center justify-center p-8 md:p-12"
            >
              <Image
                src="/logos/bright-automations.png"
                alt="Bright Automations"
                width={520}
                height={162}
                className="object-contain w-auto h-auto max-w-[82%] md:max-w-[460px] max-h-[150px] md:max-h-[220px] transition-transform duration-500 group-hover:scale-105"
              />
            </a>
          </motion.div>

          {/* Text — second on mobile, right column on desktop */}
          <motion.div
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center p-6 py-10 md:p-12 lg:p-20 md:order-2"
          >
            <div>
              <h3 className="text-3xl md:text-4xl font-display text-gray-900 mb-6">
                Proudly Partnered with Bright Automations
              </h3>
              <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                Bright Automations is the software and automation partner behind Brighton Road Landscaping.
                They build and maintain the technology that powers this website and the systems running
                behind the scenes — so our team can stay focused on what we do best: your property.
                Bright Automations builds custom software and automation for local service businesses.
              </p>
              <a href="https://www.brightautomations.org/" target="_blank" rel="noopener noreferrer">
                <button className="bg-green-700 hover:bg-green-600 text-white px-8 py-3 rounded-lg transition font-semibold">
                  Visit Bright Automations
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section - KEEP AS IS */}
      <section id="faq">
        <motion.div
          ref={faqRef}
          initial={{ opacity: 0, y: 50 }}
          animate={isFAQInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <FAQSection />
        </motion.div>
      </section>
      
      <Footer />
    </div>
  );
}