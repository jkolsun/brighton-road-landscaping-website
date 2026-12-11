import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/data/reviews';

// Every line here is a fact the owners have already put on the site or that
// their Google reviews say. No invented years, licenses or numbers.
const STORY = [
  { year: '2022', text: 'Declan O’Brien starts Brighton Road the summer before his freshman year of high school, mowing lawns around Plymouth Meeting.' },
  { year: '2024', text: 'His younger brother Tristan joins the crew.' },
  { year: '2025', text: 'Their older brother Aiden joins and starts running the business full time.' },
  { year: '2026', text: 'The crew grows and the work moves from lawns to landscape design, patios, walls, Belgian block and masonry.' },
];

const STEPS = [
  { title: 'We walk the property', text: 'Aiden or Declan walks the yard with you, listens to what you want, and points out what the site needs: slope, drainage, sun and access.' },
  { title: 'You get a clear estimate', text: 'Usually within 24 hours, written out line by line so you can choose exactly what you want done.' },
  { title: 'Our crew builds it', text: 'The same in-house crew digs it out, builds the base and sets every piece. You get a reminder before we arrive.' },
  { title: 'We see it through', text: 'We keep you posted while the work is going on and check in until it is done the way you wanted.' },
];

const TEAM = [
  { name: 'Declan O’Brien', role: 'Founder & Co-Owner', image: '/images/declan.jpg', bio: 'Started Brighton Road in 2022, the summer before his freshman year of high school, and built it into the company it is today.' },
  { name: 'Aiden O’Brien', role: 'Co-Owner', image: '/images/aiden.jpg', bio: 'Runs Brighton Road full time. Most customers meet Aiden first: he walks the property, writes the estimate and checks in while the crew works.' },
  { name: 'Tristan O’Brien', role: 'Co-Owner', image: '/logos/tristan.jpg', bio: 'Joined his brothers in 2024 and works on the crew whenever he is not on the football field.' },
  { name: 'Jared Kolsun', role: 'Marketing & IT', image: '/images/jared.jpg', bio: 'Joined in 2025 and runs the website, social media and the systems behind the scenes.' },
];

const SERVICES = [
  { name: 'Landscape Design', href: '/services/landscape-design', text: 'Planting plans drawn to scale, then planted by our crew' },
  { name: 'Hardscaping', href: '/services/hardscaping', text: 'Paver patios, walkways, retaining walls and steps' },
  { name: 'Concrete & Masonry', href: '/services/concrete-masonry', text: 'Belgian block, concrete aprons, brick steps and block walls' },
  { name: 'Seasonal Cleanups', href: '/services/seasonal-cleanups', text: 'Spring and fall cleanups and leaf removal' },
  { name: 'Commercial Snow Removal', href: '/services/commercial-snow-removal', text: 'Plowing, salting and sidewalks for businesses' },
];

export default function AboutUsSection() {
  return (
    <>
      {/* Who we are, with the whole crew */}
      <section className="bg-white">
        <div className="grid md:grid-cols-2">
          <div className="flex items-center p-6 py-12 md:p-12 lg:p-20">
            <div className="max-w-xl">
              <h1 className="text-5xl md:text-7xl font-display text-gray-900 leading-[0.9] mb-6">About Brighton Road</h1>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-5">
                Brighton Road Landscaping started in 2022 as a neighborhood lawn mowing service in Plymouth Meeting. Today it
                is a family-owned crew that designs landscapes and builds patios, walkways, retaining walls, Belgian block and
                masonry for homes across Montgomery County and the Main Line.
              </p>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
                The owners still do the walk-throughs and our own crew does the work, so the people you meet are the people
                who build it.
              </p>
              <dl className="grid grid-cols-3 border-y border-gray-200 divide-x divide-gray-200 mb-8">
                <div className="py-4 pr-3">
                  <dt className="text-sm text-gray-500">Founded</dt>
                  <dd className="font-display text-3xl md:text-4xl text-gray-900 leading-none mt-1">2022</dd>
                </div>
                <div className="py-4 px-3">
                  <dt className="text-sm text-gray-500">Google rating</dt>
                  <dd className="font-display text-3xl md:text-4xl text-gray-900 leading-none mt-1">{GOOGLE_RATING.toFixed(1)}</dd>
                </div>
                <div className="py-4 pl-3">
                  <dt className="text-sm text-gray-500">Google reviews</dt>
                  <dd className="font-display text-3xl md:text-4xl text-gray-900 leading-none mt-1">{GOOGLE_REVIEW_COUNT}</dd>
                </div>
              </dl>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-4 max-w-md sm:max-w-none">
                <Link href="/quote" className="w-full sm:w-auto bg-green-700 hover:bg-green-600 text-white px-4 sm:px-8 py-3 rounded-lg font-semibold text-base md:text-lg transition-colors inline-flex items-center justify-center text-center">Get a Free Quote</Link>
                <Link href="/gallery" className="w-full sm:w-auto border-2 border-green-700 text-green-700 hover:bg-green-50 px-4 sm:px-8 py-[10px] rounded-lg font-semibold text-base md:text-lg transition-colors inline-flex items-center justify-center text-center">See Our Work</Link>
              </div>
            </div>
          </div>
          <div className="relative h-[440px] md:h-auto md:min-h-[720px]">
            <Image src="/images/work/crew-team.jpg" alt="The Brighton Road Landscaping crew in front of the company banner" fill priority className="object-cover object-top" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Our story: a real sequence of years */}
      <section className="bg-green-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-16">
          <div>
            <h2 className="text-5xl md:text-7xl font-display leading-[0.9]">Our story</h2>
            <p className="mt-5 text-lg md:text-xl text-white/80 leading-relaxed max-w-md">
              Three brothers from Plymouth Meeting, one company, and a crew that keeps growing.
            </p>
          </div>
          <ol className="border-t border-white/20">
            {STORY.map((s) => (
              <li key={s.year} className="grid grid-cols-[5.5rem_1fr] md:grid-cols-[8rem_1fr] gap-4 py-5 md:py-6 border-b border-white/20">
                <span className="font-display text-3xl md:text-5xl leading-none text-green-300 tabular-nums">{s.year}</span>
                <p className="text-lg md:text-xl leading-snug text-white/90">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How a project works: a real sequence, so the steps are numbered */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-display text-gray-900 leading-[0.95] mb-10 md:mb-14 max-w-3xl">How a project works</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-green-700 pt-5">
                <span className="font-display text-4xl text-green-700 leading-none tabular-nums">{i + 1}</span>
                <h3 className="font-display text-2xl md:text-3xl text-gray-900 leading-none mt-3">{s.title}</h3>
                <p className="text-gray-700 text-lg leading-relaxed mt-3">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The team */}
      <section className="bg-[#f4f3ef] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-display text-gray-900 leading-[0.95] mb-10 md:mb-14">The team</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {TEAM.map((m) => (
              <li key={m.name}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-gray-300">
                  <Image src={m.image} alt={m.name} fill className="object-cover object-[50%_30%]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <h3 className="font-display text-3xl text-gray-900 leading-none mt-5">{m.name}</h3>
                <p className="text-green-700 font-semibold mt-2">{m.role}</p>
                <p className="text-gray-700 leading-relaxed mt-3">{m.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we do, in the owners' order */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[1fr_1.4fr] gap-8 md:gap-16">
          <h2 className="text-4xl md:text-6xl font-display text-gray-900 leading-[0.95]">What we do</h2>
          <ul className="border-t border-gray-200">
            {SERVICES.map((s) => (
              <li key={s.href} className="border-b border-gray-200">
                <Link href={s.href} className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 py-5">
                  <span className="font-display text-2xl md:text-3xl text-gray-900 group-hover:text-green-700 transition-colors leading-none">{s.name}</span>
                  <span className="text-gray-600 sm:text-right">{s.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Careers */}
      <section className="bg-green-50">
        <div className="grid md:grid-cols-2">
          <div className="relative h-[300px] md:h-auto md:min-h-[520px] md:order-2">
            <Image src="/images/homepage1.JPG" alt="Brighton Road Landscaping at the Williamson College of Trades career fair" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div className="flex items-center p-6 py-12 md:p-12 lg:p-20">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-display text-gray-900 leading-[0.95] mb-6">Work with us</h2>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
                We sponsor the Williamson College of Trades career fair and hire people who want to learn the trade and take
                pride in the work. If that sounds like you, we would like to hear from you.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-4 max-w-md sm:max-w-none">
                <Link href="/join" className="w-full sm:w-auto bg-green-700 hover:bg-green-600 text-white px-4 sm:px-8 py-3 rounded-lg font-semibold text-base md:text-lg transition-colors inline-flex items-center justify-center text-center">Join Our Team</Link>
                <Link href="/contact" className="w-full sm:w-auto border-2 border-green-700 text-green-700 hover:bg-white px-4 sm:px-8 py-[10px] rounded-lg font-semibold text-base md:text-lg transition-colors inline-flex items-center justify-center text-center">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
