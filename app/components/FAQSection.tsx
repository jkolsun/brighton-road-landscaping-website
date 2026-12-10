'use client';

import { useState } from 'react';
import Link from 'next/link';

const SERVICES = [
  { name: 'Hardscaping', href: '/services/hardscaping' },
  { name: 'Landscape Design & Build', href: '/services/landscape-design' },
  { name: 'Drainage & Grading', href: '/services/drainage' },
  { name: 'Landscape Lighting', href: '/services/landscape-lighting' },
  { name: 'Seasonal Cleanups', href: '/services/seasonal-cleanups' },
  { name: 'Commercial Snow Removal', href: '/services/commercial-snow-removal' },
];

const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'What services do you provide?',
    answer: (
      <>
        <p>Brighton Road Landscaping is a full-service crew. Tap any service to learn more:</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="font-semibold text-green-700 hover:text-green-600 underline underline-offset-4 decoration-green-700/30 hover:decoration-green-600 transition-colors"
              >
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    question: 'What areas do you service?',
    answer: (
      <p>
        Brighton Road Landscaping serves all of Montgomery County, PA and the Main Line, mainly focusing on our hometown of
        Plymouth Meeting and the surrounding areas of Conshohocken, Blue Bell, King of Prussia, Audubon, Fort Washington,
        Lafayette Hill, Wayne, Bryn Mawr, Ardmore, Villanova, Radnor, Gladwyne, Devon, and Berwyn.
      </p>
    ),
  },
  {
    question: 'Do you offer free estimates?',
    answer: (
      <p>
        Absolutely — every estimate is free and no-obligation. Head over to our{' '}
        <Link href="/quote" className="font-semibold text-green-700 hover:text-green-600 underline underline-offset-2">
          Get a Quote
        </Link>{' '}
        page or give us a call, and we&apos;ll set up a time to walk your property, talk through your vision, and put
        together a detailed proposal.
      </p>
    ),
  },
  {
    question: 'How do you get paid?',
    answer: (
      <p>
        For weekly maintenance, our clients receive a bill via email that can be paid with either a credit/debit card
        or an ACH bank transfer. Payments are processed securely through Stripe. For our other services, we accept cash,
        check, Venmo, Zelle, or credit/debit card (a 3% transaction fee applies).
      </p>
    ),
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-50 py-14 md:py-24">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-display mb-8 md:mb-10 text-center text-gray-900">Frequently Asked Questions</h2>
        <div className="border-t border-gray-300">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div key={index} className="border-b border-gray-300">
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={open}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-lg md:text-xl font-semibold text-gray-900 group-hover:text-green-700 transition-colors">{faq.question}</span>
                  <span
                    aria-hidden
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-green-700/40 text-green-700 text-xl leading-none transition-transform ${open ? 'rotate-45' : ''}`}
                  >
                    +
                  </span>
                </button>
                {open && (
                  <div className="pb-6 -mt-1 leading-relaxed text-gray-700 text-base md:text-lg">{faq.answer}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
