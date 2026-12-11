'use client';

import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGoogle } from 'react-icons/fa';
import Link from 'next/link';
import Footer from '@/components/Footer';

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-green-700 py-24">
        <motion.div 
          className="relative z-10 max-w-7xl mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-display text-white mb-6 tracking-wide">
            GET IN TOUCH
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Call, email or request a quote online.
          </p>
        </motion.div>
      </section>

      {/* Contact details + quote */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-display text-gray-900 mb-8">Reach Us Directly</h2>
            <dl className="divide-y divide-gray-200 border-y border-gray-200">
              <div className="py-5">
                <dt className="text-sm font-semibold text-gray-500 mb-1">Phone</dt>
                <dd><a href="tel:4845351936" className="text-2xl md:text-3xl font-semibold text-green-700 hover:text-green-600 transition-colors">(484) 535-1936</a></dd>
              </div>
              <div className="py-5">
                <dt className="text-sm font-semibold text-gray-500 mb-1">Email</dt>
                <dd><a href="mailto:brightonroadlandscaping@gmail.com" className="text-lg text-gray-900 hover:text-green-700 break-all transition-colors">brightonroadlandscaping@gmail.com</a></dd>
              </div>
              <div className="py-5">
                <dt className="text-sm font-semibold text-gray-500 mb-1">Service area</dt>
                <dd className="text-lg text-gray-900">Plymouth Meeting, PA and the Main Line and Montgomery County towns around it</dd>
              </div>
              <div className="py-5">
                <dt className="text-sm font-semibold text-gray-500 mb-1">Hours</dt>
                <dd className="text-lg text-gray-900">Open 24/7, every day of the week</dd>
              </div>
            </dl>
            <div className="flex gap-3 mt-8">
              {[
                { label: 'Facebook', href: 'https://www.facebook.com/BrightonRoadLandscaping', Icon: FaFacebookF },
                { label: 'Instagram', href: 'https://www.instagram.com/brightonroadlandscaping/', Icon: FaInstagram },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/brighton-road-landscaping-0b6b45378/', Icon: FaLinkedinIn },
                { label: 'Google', href: 'https://www.google.com/search?q=brighton+road+landscaping', Icon: FaGoogle },
              ].map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-11 h-11 rounded-full bg-green-700 hover:bg-green-600 text-white flex items-center justify-center transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-8 md:p-10">
            <h2 className="text-3xl md:text-4xl font-display text-gray-900 mb-4">Get a Free Quote</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Seasonal cleanup, winter snow service or a whole new landscape: tell us about the job and
              we&apos;ll come back with a free, no-obligation quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/quote" className="sm:flex-1">
                <button className="w-full bg-green-700 hover:bg-green-600 text-white px-6 py-3 md:py-4 rounded-lg font-semibold text-base md:text-lg transition-colors">Get a Free Quote</button>
              </Link>
              <a href="tel:4845351936" className="sm:flex-1">
                <button className="w-full border-2 border-green-700 text-green-700 bg-white hover:bg-green-50 px-6 py-[10px] md:py-[14px] rounded-lg font-semibold text-base md:text-lg transition-colors">Call Now</button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}