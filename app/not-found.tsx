import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <section className="bg-green-700 text-white py-24 md:py-32 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-display mb-5">PAGE NOT FOUND</h1>
        <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-10">
          That page moved or never existed. Here are the places most people are looking for.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="bg-white text-green-800 hover:bg-green-50 px-8 py-3 md:py-4 rounded-lg font-semibold text-base md:text-lg transition-colors">Go to the homepage</Link>
          <Link href="/services" className="border-2 border-white/80 text-white hover:bg-white/10 px-8 py-[10px] md:py-[14px] rounded-lg font-semibold text-base md:text-lg transition-colors">See our services</Link>
          <Link href="/quote" className="border-2 border-white/80 text-white hover:bg-white/10 px-8 py-[10px] md:py-[14px] rounded-lg font-semibold text-base md:text-lg transition-colors">Get a free quote</Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
