'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import {
  ArrowRightIcon,
  SparklesIcon,
  HomeIcon,
  CloudIcon,
  WrenchScrewdriverIcon
} from '@heroicons/react/24/solid';
import SnowflakeIcon from '@/components/SnowflakeIcon';

// Ordered by value: signature design/build work first, then recurring
// maintenance, then seasonal — mirrors the homepage hero order.
const services = [
  {
    name: 'Landscape Design & Build',
    slug: 'landscape-design',
    description: 'Custom landscape design and full installation, handled by one in-house crew',
    image: '/images/flowerbeds.jpg',
    icon: HomeIcon,
  },
  {
    name: 'Hardscaping',
    slug: 'hardscaping',
    description: 'Custom patios, walkways, and retaining walls built to last',
    image: '/images/hardscape.jpg',
    icon: WrenchScrewdriverIcon,
  },
  {
    name: 'Seasonal Cleanups',
    slug: 'seasonal-cleanups',
    description: 'Spring and fall cleanup services to keep your property pristine',
    image: '/images/cleanups.jpg',
    icon: SparklesIcon,
  },
  {
    name: 'Drainage & Irrigation',
    slug: 'drainage',
    description: 'French drains and grading to fix standing water, plus sprinkler systems that keep it green',
    image: '/images/drainage-cover.jpg',
    icon: CloudIcon,
  },
  {
    name: 'Commercial Snow Removal',
    slug: 'commercial-snow-removal',
    description: 'Plowing, salting, and sidewalk clearing that keep commercial properties safe and open all winter',
    image: '/images/snow.jpg',
    icon: SnowflakeIcon,
  }
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Banner - Keep as is */}
      <section className="relative bg-green-700 text-white py-24 overflow-hidden">
        <motion.div 
          className="relative z-10 max-w-7xl mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-display mb-6 tracking-wide">
            OUR SERVICES
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Design, build and upkeep for homes and businesses across Montgomery County and the Main Line.
          </p>
        </motion.div>
      </section>

      {/* All Premier Services Section */}
      <section className="py-14 md:py-20 px-6 max-w-7xl mx-auto">
        {/* Services grid — centered flex so the last row sits in the middle */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {services.map((service) => (
            <div key={service.name} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]">
              <Link href={`/services/${service.slug}`} className="group block">
                <div className="relative h-[340px] md:h-[380px] rounded-lg overflow-hidden bg-gray-200">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h2 className="text-3xl font-display text-white leading-tight mb-2">{service.name}</h2>
                    <p className="text-white/90 text-base mb-4">{service.description}</p>
                    <span className="font-semibold text-white underline underline-offset-4 decoration-white/40 group-hover:decoration-white transition-colors">
                      Learn more
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Section - Keep as is */}
      <section className="bg-gray-50 py-16">
        <motion.div 
          className="max-w-4xl mx-auto text-center px-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-display text-gray-900 mb-6">
            Tell Us About Your Property
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Free, no-obligation quotes, usually within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <button className="bg-green-700 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg transition">
                Get Free Quote
              </button>
            </Link>
            <Link href="/contact">
              <button className="border-2 border-green-700 text-green-700 hover:bg-green-50 px-8 py-4 rounded-lg font-semibold text-lg transition">
                Contact Us
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </>
  );
}