"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from '@/components/Footer';
import { StarIcon } from '@heroicons/react/24/solid';
import { REVIEWS, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/data/reviews';

const PAGE = 24;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthYear = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;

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

const initials = (name: string) =>
  name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export default function TestimonialsPage() {
  const [shown, setShown] = useState(PAGE);
  const visible = REVIEWS.slice(0, shown);
  return (
    <>
      {/* Hero */}
      <section className="relative bg-green-700 py-20 overflow-hidden">
        <motion.div
          className="relative z-10 max-w-3xl mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-display text-white mb-6 tracking-wide">
            CLIENT REVIEWS
          </h1>
          <p className="text-lg md:text-2xl text-white/90">
            Every review below is from a real customer on Google, copied word for word.
          </p>
          <a
            href="https://share.google/5v5xiQz6FsFcyhFgh"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 bg-white rounded-full px-5 py-3 hover:bg-green-50 transition-colors"
            aria-label={`Rated ${GOOGLE_RATING.toFixed(1)} out of 5 from ${GOOGLE_REVIEW_COUNT} Google reviews. Read them on Google`}
          >
            <GoogleG className="w-7 h-7" />
            <span className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
              ))}
            </span>
            <span className="font-bold text-gray-900">{GOOGLE_RATING.toFixed(1)}</span>
            <span className="text-gray-600">{GOOGLE_REVIEW_COUNT} reviews</span>
          </a>
        </motion.div>
      </section>

      {/* Reviews: newest first, masonry columns so varying lengths stay tidy, more on request */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
            {visible.map((r) => (
              <figure key={`${r.name}-${r.date}-${r.text.slice(0, 24)}`} className="mb-6 break-inside-avoid bg-white rounded-lg border border-gray-200 p-6">
                <figcaption className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 shrink-0 rounded-full bg-green-700 text-white flex items-center justify-center font-bold text-sm" aria-hidden>
                    {initials(r.name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-gray-900 leading-tight">{r.name}</span>
                    <span className="flex items-center gap-2 text-sm">
                      <span className="text-yellow-400 tracking-tight" role="img" aria-label={`${r.rating} out of 5 stars`}>{'★'.repeat(r.rating)}<span className="text-gray-300">{'★'.repeat(5 - r.rating)}</span></span>
                      <span className="text-gray-500">{monthYear(r.date)}</span>
                    </span>
                  </span>
                </figcaption>
                <blockquote className="text-gray-700 leading-relaxed whitespace-pre-line">{r.text}</blockquote>
              </figure>
            ))}
          </div>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
            {shown < REVIEWS.length && (
              <button type="button" onClick={() => setShown((n) => n + PAGE)} className="bg-green-700 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold text-base md:text-lg transition-colors">
                Show more reviews
              </button>
            )}
            <a href="https://share.google/5v5xiQz6FsFcyhFgh" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-green-300 text-gray-800 font-semibold px-5 py-3 rounded-lg transition-colors">
              <GoogleG className="w-5 h-5" />
              See all {GOOGLE_REVIEW_COUNT} on Google
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-green-700 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-6 md:gap-8 text-center max-w-3xl mx-auto">
            {[
              { num: GOOGLE_RATING.toFixed(1), label: 'Google rating' },
              { num: String(GOOGLE_REVIEW_COUNT), label: 'Google reviews' },
              { num: '2022', label: 'Founded' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <p className="text-5xl font-display text-white">{s.num}</p>
                <p className="text-white/80 mt-2">{s.label}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/quote" className="bg-white text-green-800 hover:bg-gray-100 px-8 py-3 md:py-4 rounded-lg font-semibold text-base md:text-lg shadow-lg transition inline-flex items-center justify-center text-center">Get Your Free Quote</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
