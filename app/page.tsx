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

const FB_URL = 'https://www.facebook.com/BrightonRoadLandscaping';
const IG_URL = 'https://www.instagram.com/brightonroadlandscaping/';
const GOOGLE_REVIEWS_URL = 'https://share.google/5v5xiQz6FsFcyhFgh';

// Hero carousel — one full-screen slide per service, each photo matched to the service.
const SLIDES: { name: string; tagline: string; img: string; video?: string }[] = [
  { name: 'Landscape Design & Build', tagline: 'Custom landscapes, designed and installed for your property.', img: '/images/projects/landscape-design-build-hero.jpg' },
  { name: 'Hardscaping', tagline: 'Paver patios, walkways, and stonework built to last.', img: '/images/projects/hardscaping-hero.jpg' },
  { name: 'Mulch & Garden Beds', tagline: 'Crisp, fresh beds that make the whole yard pop.', img: '/images/projects/IMG_2122.JPG' },
  { name: 'Commercial Snow Removal', tagline: 'Plowing, salting, and sidewalk clearing that keep your property safe all winter.', img: '/images/snow.jpg' },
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

  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const n = SLIDES.length;
  const go = useCallback((d: number) => setActive((p) => (p + d + n) % n), [n]);

  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % n), 6500);
    return () => clearInterval(t);
  }, [n]);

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
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const slide = SLIDES[active];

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

      {/* Hero — full-screen service carousel; scroll down for the full homepage */}
      <div className="relative h-screen w-full overflow-hidden bg-black">
        {SLIDES.map((s, idx) => (
          <div key={s.name} className={`absolute inset-0 transition-opacity ease-in-out duration-[1200ms] ${idx === active ? 'opacity-100' : 'opacity-0'}`} aria-hidden={idx !== active}>
            {s.video ? (
              <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline poster={s.img} preload="auto">
                <source src={s.video} type="video/mp4" />
              </video>
            ) : (
              <Image src={s.img} alt={`${s.name} — Brighton Road Landscaping`} fill priority={idx === 0} sizes="100vw" className={`object-cover transition-transform ease-out duration-[7000ms] ${idx === active ? 'scale-110' : 'scale-100'}`} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/55" />
          </div>
        ))}

        <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.div key={active} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="max-w-5xl">
            <h1 className="text-white font-display leading-[0.92] text-6xl md:text-8xl lg:text-9xl drop-shadow-2xl">{slide.name}</h1>
            <p className="text-white/90 text-lg md:text-2xl mt-5 max-w-2xl mx-auto drop-shadow-lg">{slide.tagline}</p>
            <div className="mt-9 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link href="/quote" className="w-full max-w-xs sm:w-auto">
                <button className="w-full bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-lg font-semibold text-lg md:text-xl shadow-2xl shadow-black/30 transition-colors">
                  Get a Free Quote
                </button>
              </Link>
              <a href="tel:4845351936" className="w-full max-w-xs sm:w-auto">
                <button className="w-full border-2 border-white/80 text-white hover:bg-white/10 px-10 py-[14px] rounded-lg font-semibold text-lg md:text-xl transition-colors">
                  Call (484) 535-1936
                </button>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Desktop: arrows on the sides */}
        <button onClick={() => go(-1)} aria-label="Previous service" className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-30 w-14 h-14 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur items-center justify-center text-white transition"><ChevronLeftIcon className="w-7 h-7" /></button>
        <button onClick={() => go(1)} aria-label="Next service" className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 w-14 h-14 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur items-center justify-center text-white transition"><ChevronRightIcon className="w-7 h-7" /></button>

        {/* Controls — dots, with arrows alongside them on mobile so they never cover the copy */}
        <div className="absolute bottom-24 md:bottom-10 inset-x-0 z-30 flex items-center justify-center gap-4">
          <button onClick={() => go(-1)} aria-label="Previous service" className="md:hidden w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur flex items-center justify-center text-white transition shrink-0"><ChevronLeftIcon className="w-5 h-5" /></button>
          <div className="flex items-center justify-center gap-3">
            {SLIDES.map((s, idx) => (
              <button key={s.name} onClick={() => setActive(idx)} aria-label={`Go to ${s.name}`} className={`h-2 rounded-full transition-all duration-300 ${idx === active ? 'w-9 bg-green-400' : 'w-2.5 bg-white/50 hover:bg-white/90'}`} />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next service" className="md:hidden w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur flex items-center justify-center text-white transition shrink-0"><ChevronRightIcon className="w-5 h-5" /></button>
        </div>
      </div>

      {/* Complete Landscaping Services Section - FULL BLEED */}
<section className="bg-white md:min-h-[600px]">
  <div className="grid md:grid-cols-2 h-full">
    <motion.div
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="flex items-center p-6 py-10 md:p-12 lg:p-20"
    >
      <div>
        <h2 className="text-4xl md:text-5xl font-display text-gray-900 mb-6">
          Complete Landscaping Services
        </h2>
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
          Brighton Road Landscaping offers both residential and commercial landscaping services.
          Located in Plymouth Meeting PA, we service the surrounding areas of King of Prussia,
          Blue Bell, Conshohocken, Wayne, Bryn Mawr, Ardmore, and the Main Line, providing comprehensive lawn and landscape services. From the installation of landscapes, hardscapes, and drainage systems,
          as well as the maintenance and enhancements of lawns and landscapes,
          Brighton Road Landscaping is here to serve you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/about">
            <button className="bg-green-700 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold transition text-lg">
              About Us
            </button>
          </Link>
          <Link href="/quote">
            <button className="border-2 border-green-700 text-green-700 hover:bg-green-50 px-8 py-3 rounded-lg font-semibold transition text-lg">
              Get a Quote
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
    <motion.div
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative h-[260px] md:h-auto md:min-h-[600px]"
    >
      <Image
        src="/images/homepage1.JPG"
        alt="Complete Landscaping Services"
        fill
        className="object-cover"
      />
    </motion.div>
  </div>
</section>

      {/* Hardscaping — photo left, text right (stacks on mobile) */}
      <section className="bg-white">
        <div className="grid md:grid-cols-2">
          <div className="relative h-[280px] md:h-auto md:min-h-[600px]">
            <Image src="/images/hardscape.jpg" alt="Paver steps and river rock built by Brighton Road Landscaping" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div className="flex items-center p-6 py-10 md:p-12 lg:p-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-display text-gray-900 leading-[1.02] mb-6">
                Patios, Walkways &amp; Retaining Walls
              </h2>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 max-w-xl">
                New patios, walkways, retaining walls, stairs and fireplaces, built in pavers, brick and natural
                stone. Every hardscape is laid out to fit your property&apos;s style, layout and grade, so it
                looks right and holds up for years.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services/hardscaping">
                  <button className="w-full sm:w-auto bg-green-700 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors">
                    See Hardscaping
                  </button>
                </Link>
                <Link href="/quote">
                  <button className="w-full sm:w-auto border-2 border-green-700 text-green-700 hover:bg-green-50 px-8 py-[10px] rounded-lg font-semibold text-lg transition-colors">
                    Get a Quote
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do — one ruled list, each row links to its service page */}
      <section className="bg-gray-50 py-14 md:py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1fr_2fr] gap-10 md:gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-display text-gray-900 mb-4">What We Do</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-sm">
              Design, build and upkeep for homes and businesses across Montgomery County and the Main Line.
            </p>
            <Link href="/services" className="hidden md:inline-block">
              <button className="bg-green-700 hover:bg-green-600 text-white px-7 py-3 rounded-lg font-semibold transition-colors">
                View All Services
              </button>
            </Link>
          </div>
          <ul className="border-t border-gray-300">
            {[
              { title: 'Landscape Design & Build', desc: 'Custom landscapes designed and planted for your property', href: '/services/landscape-design', img: '/images/flowerbeds.jpg' },
              { title: 'Hardscaping', desc: 'Patios, walkways, retaining walls and stonework', href: '/services/hardscaping', img: '/images/hardscape.jpg' },
              { title: 'Seasonal Cleanups', desc: 'Spring and fall cleanups, leaf removal and fresh mulch', href: '/services/seasonal-cleanups', img: '/images/cleanups.jpg' },
              { title: 'Drainage & Irrigation', desc: 'French drains and grading for standing water, plus sprinkler systems', href: '/services/drainage', img: '/images/drainage-cover.jpg' },
              { title: 'Commercial Snow Removal', desc: 'Plowing, salting and sidewalk clearing for commercial properties', href: '/services/commercial-snow-removal', img: '/images/snow.jpg' },
            ].map((s) => (
              <li key={s.title} className="border-b border-gray-300">
                <Link href={s.href} className="group flex items-center gap-4 md:gap-6 py-4 md:py-5">
                  <div className="relative w-20 h-16 md:w-28 md:h-20 shrink-0 overflow-hidden rounded-md bg-gray-200">
                    <Image src={s.img} alt="" fill className="object-cover" sizes="112px" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl md:text-3xl text-gray-900 group-hover:text-green-600 transition-colors leading-tight">{s.title}</h3>
                    <p className="text-gray-600 text-base md:text-lg leading-snug">{s.desc}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" className="md:hidden">
            <button className="w-full bg-green-700 hover:bg-green-600 text-white px-7 py-3 rounded-lg font-semibold transition-colors">
              View All Services
            </button>
          </Link>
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
            <Image src="/images/homepage2.JPG" alt="Brighton Road crew aerating a lawn" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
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