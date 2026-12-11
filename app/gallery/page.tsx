'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import LoopVideo from '@/components/LoopVideo';
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon, ArrowsPointingOutIcon } from '@heroicons/react/24/solid';

// On-the-job reels from the crew's phones.
const REELS = [
  { clip: 'patio-wall-walk', label: 'New patio and retaining wall' },
  { clip: 'patio-sand-sweep', label: 'Sweeping joint sand into a new patio' },
  { clip: 'stone-steps', label: 'Bringing in stone for natural steps' },
  { clip: 'walkway-curved', label: 'A finished curved walkway' },
  { clip: 'driveway-entrance', label: 'Belgian block and a concrete apron at a driveway entrance' },
  { clip: 'brick-steps-mortar', label: 'Setting brick steps in mortar' },
];

// Every project photo: hardscape work first, then planting and beds.
const IMAGES: string[] = [
  '/images/work/patio-gray-seat-wall-steps.jpg',
  '/images/work/walkway-curved-pavers.jpg',
  '/images/work/walkway-flagstone-steps.jpg',
  '/images/work/patio-gray-full.jpg',
  '/images/work/natural-stone-steps-from-deck.jpg',
  '/images/work/patio-tan-seat-wall-steps.jpg',
  '/images/work/belgian-block-apron.jpg',
  '/images/work/front-stoop-and-walkway.jpg',
  '/images/work/patio-gray-corner-steps.jpg',
  '/images/work/walkway-channel-drain.jpg',
  '/images/work/retaining-wall-arborvitae.jpg',
  '/images/work/patio-tan-from-deck.jpg',
  '/images/work/belgian-block-border.jpg',
  '/images/work/patio-gray-steps-close.jpg',
  '/images/work/natural-stone-steps.jpg',
  '/images/work/walkway-channel-drain-driveway.jpg',
  '/images/work/patio-gray-evening.jpg',
  '/images/work/side-walkway-river-rock.jpg',
  '/images/work/patio-pool-3.jpg',
  '/images/work/patio-tan-steps.jpg',
  '/images/work/porch-pavers-channel-drain.jpg',
  '/images/work/patio-gray-wide.jpg',
  '/images/work/natural-stone-steps-2.jpg',
  '/images/work/concrete-apron.jpg',
  '/images/work/patio-pool-1.jpg',
  '/images/work/walkway-flagstone-patio.jpg',
  '/images/work/patio-gray-side-steps.jpg',
  '/images/work/side-walkway-river-rock-2.jpg',
  '/images/work/patio-gray-seat-wall.jpg',
  '/images/work/patio-pool-2.jpg',
  '/images/work/patio-gray-along-fence.jpg',
  '/images/work/patio-gray-steps-evening.jpg',
  '/images/work/planting-mums.jpg',
  '/images/work/retaining-wall-building.jpg',
  '/images/work/patio-excavation.jpg',
  '/images/work/crew-setting-stone-steps.jpg',
  '/images/work/brick-steps-mortar.jpg',
  '/images/work/crew-on-finished-patio.jpg',
  '/images/projects/landscape-design-build-hero.jpg',
  '/images/projects/IMG_8166.JPG',
  '/images/projects/IMG_8168.JPG',
  '/images/projects/IMG_8174.JPG',
  '/images/projects/IMG_8149.JPG',
  '/images/projects/IMG_8150.JPG',
  '/images/projects/IMG_8151.JPG',
  '/images/projects/IMG_8152.JPG',
  '/images/projects/IMG_8134.JPG',
  '/images/projects/IMG_8135_2.JPG',
  '/images/projects/IMG_8196.JPG',
  '/images/projects/IMG_7812.JPG',
  '/images/projects/IMG_7813.JPG',
  '/images/projects/IMG_7820.JPG',
  '/images/projects/IMG_7821.JPG',
  '/images/projects/IMG_7823.JPG',
  '/images/projects/IMG_2085.JPG',
  '/images/projects/IMG_2086.JPG',
  '/images/projects/IMG_2122.JPG',
  '/images/projects/IMG_2124.JPG',
  '/images/projects/IMG_0251.JPG',
  '/images/projects/IMG_0252.JPG',
  '/images/install.JPG',
  '/images/flowerbed.jpg',
  '/images/flowerbeds.jpg',
  '/images/sprinkle.jpg',
];

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Cleanup body overflow on unmount (e.g. navigating away with lightbox open)
  useEffect(() => {
    return () => { document.body.style.overflow = ''; };
  }, []);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  }, []);

  const goNext = useCallback(() => {
    setLightboxIndex(prev => prev !== null ? (prev + 1) % IMAGES.length : null);
  }, []);

  const goPrev = useCallback(() => {
    setLightboxIndex(prev => prev !== null ? (prev - 1 + IMAGES.length) % IMAGES.length : null);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, goNext, goPrev]);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-green-700 py-24 overflow-hidden">
        <motion.div
          className="relative z-10 max-w-7xl mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-display text-white mb-6 tracking-wide">
            OUR WORK
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Patios, walkways, walls, steps, Belgian block and plantings from jobs across Montgomery County and the Main Line.
          </p>
        </motion.div>
      </section>

      {/* Reels */}
      <section className="bg-green-800 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-5xl font-display text-white mb-6 md:mb-8">On the job</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {REELS.map((r) => (
              <figure key={r.clip}>
                <div className="relative aspect-[9/16] overflow-hidden rounded-md bg-black/30">
                  <LoopVideo src={`/media/${r.clip}.mp4`} poster={`/media/${r.clip}.jpg`} label={r.label} className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <figcaption className="text-white/80 mt-3 leading-snug">{r.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid — uniform tiles, no filters */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {IMAGES.map((src, index) => (
              <motion.button
                type="button"
                key={src}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}
                onClick={() => openLightbox(index)}
                className="group relative aspect-[4/5] rounded-md overflow-hidden cursor-pointer bg-gray-200"
                aria-label={`View project photo ${index + 1}`}
              >
                <Image
                  src={src}
                  alt={`Brighton Road Landscaping project ${index + 1} in Montgomery County, PA`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
                    <ArrowsPointingOutIcon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <motion.div
          className="max-w-4xl mx-auto text-center px-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-display text-gray-900 mb-4">
            Start With a Free Quote
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Every job on this page started with a quote request. Tell us what you have in mind.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-green-700 hover:bg-green-600 text-white px-8 py-3 md:py-4 rounded-lg font-semibold text-base md:text-lg shadow-lg transition-all duration-300 inline-flex items-center justify-center text-center">Get a Free Quote</Link>
            <Link href="/services" className="border-2 border-green-700 text-green-700 hover:bg-green-50 px-8 py-[10px] md:py-[14px] rounded-lg font-semibold text-base md:text-lg transition-all duration-300 inline-flex items-center justify-center text-center">View Services</Link>
          </div>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox} aria-label="Close lightbox" className="absolute top-6 right-6 z-[110] bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors">
              <XMarkIcon className="w-6 h-6 text-white" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); goPrev(); }} aria-label="Previous image" className="absolute left-4 md:left-8 z-[110] bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors">
              <ChevronLeftIcon className="w-6 h-6 text-white" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); goNext(); }} aria-label="Next image" className="absolute right-4 md:right-8 z-[110] bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors">
              <ChevronRightIcon className="w-6 h-6 text-white" />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-[90vw] h-[80vh] max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={IMAGES[lightboxIndex]}
                alt={`Brighton Road Landscaping project ${lightboxIndex + 1}`}
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />
            </motion.div>

            <div className="absolute bottom-8 left-0 right-0 text-center px-6">
              <p className="text-white/50 text-sm">{lightboxIndex + 1} / {IMAGES.length}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
