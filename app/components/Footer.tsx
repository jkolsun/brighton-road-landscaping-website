'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaGoogle } from 'react-icons/fa';
import { AREAS } from '@/lib/areas';

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Fall Cleanup & Leaf Removal', href: '/fall-cleanup' },
  { label: 'About Us', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Reviews', href: '/testimonials' },
  { label: 'Join Our Team', href: '/join' },
  { label: 'Get a Free Quote', href: '/quote' },
  { label: 'Contact Us', href: '/contact' },
];

const SOCIAL = [
  { label: 'Facebook', href: 'https://www.facebook.com/BrightonRoadLandscaping', Icon: FaFacebookF },
  { label: 'Instagram', href: 'https://www.instagram.com/brightonroadlandscaping', Icon: FaInstagram },
  { label: 'Google', href: 'https://g.page/brighton-road-landscaping', Icon: FaGoogle },
];

export default function Footer() {
  return (
    <footer className="bg-[#062616] text-white px-6 pt-14 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] gap-x-6 gap-y-10 sm:gap-10 mb-12">
          {/* Company */}
          <div className="col-span-2 lg:col-span-1">
            <Image src="/images/brighton-badge-white.png" alt="Brighton Road Landscaping" width={210} height={124} className="w-[150px] h-auto mb-5" />
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Landscape design, hardscaping, concrete and masonry, seasonal cleanups and commercial snow removal for homes
              and businesses across Montgomery County and the Main Line. Based in Plymouth Meeting, PA.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display text-xl mb-1 md:mb-4">Quick Links</h3>
            <ul className="md:space-y-2 text-sm text-white/75">
              {LINKS.map((l) => (
                <li key={l.href}><Link href={l.href} className="block py-3 md:inline-block md:py-0 hover:text-white transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Service areas: one page per town */}
          <div>
            <h3 className="font-display text-xl mb-1 md:mb-4">Service Areas</h3>
            <ul className="md:space-y-2 text-sm text-white/75">
              {AREAS.map((a) => (
                <li key={a.slug}><Link href={`/landscaping/${a.slug}`} className="block py-3 md:inline-block md:py-0 hover:text-white transition-colors">{a.name}, PA</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="font-display text-xl mb-1 md:mb-4">Contact</h3>
            <ul className="text-sm text-white/75 mb-4">
              <li><a href="tel:4845351936" className="inline-block py-2.5 text-white font-semibold text-base hover:text-green-300 transition-colors">(484) 535-1936</a></li>
              <li><a href="mailto:brightonroadlandscaping@gmail.com" className="inline-block py-3 hover:text-white transition-colors break-all">brightonroadlandscaping@gmail.com</a></li>
              <li>Open 24/7, every day of the week</li>
            </ul>
            <div className="flex gap-3">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Partner + equipment */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/10 pt-8 pb-6">
          <div className="flex items-center gap-4">
            <span className="text-sm text-white/60">Partner</span>
            <a href="https://www.brightautomations.org/" target="_blank" rel="noopener noreferrer" aria-label="Bright Automations" className="transition-opacity hover:opacity-90">
              <Image src="/logos/bright-automations.png" alt="Bright Automations" width={300} height={115} className="h-11 w-auto rounded-md" />
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-5">
            <span className="text-sm text-white/60">Equipment we trust</span>
            <Image src="/logos/cdi.png" alt="CDI" width={64} height={32} className="h-6 w-auto object-contain opacity-80" />
            <Image src="/logos/conshy-small-engine.png" alt="Conshohocken Small Engine" width={64} height={32} className="h-6 w-auto object-contain opacity-80" />
            <Image src="/logos/scag.png" alt="Scag" width={64} height={32} className="h-6 w-auto object-contain opacity-80" />
            <Image src="/logos/echo.png" alt="Echo" width={64} height={32} className="h-6 w-auto object-contain opacity-80" />
          </div>
        </div>

        {/* Towns served */}
        <div className="border-t border-white/10 pt-6 pb-6">
          <p className="text-center text-xs text-white/50 leading-relaxed max-w-4xl mx-auto">
            Serving Plymouth Meeting, Conshohocken, Blue Bell, King of Prussia, Audubon, Fort Washington, Lafayette Hill,
            Whitemarsh, Wayne, Bryn Mawr, Ardmore, Villanova, Radnor, Gladwyne, Devon, Berwyn and the Main Line.
          </p>
        </div>

        {/* Legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50 border-t border-white/10 pt-6">
          <p>© {new Date().getFullYear()} Brighton Road Landscaping LLC. Licensed &amp; insured.</p>
          <p className="flex items-center gap-4">
            <Link href="/privacy" className="inline-block py-3.5 hover:text-white transition-colors">Privacy Policy</Link>
            <span>
              Website by{' '}
              <a href="https://www.brightautomations.org/" target="_blank" rel="noopener noreferrer" className="inline-block py-3.5 text-white/70 hover:text-white underline underline-offset-2 transition-colors">
                Bright Automations
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
