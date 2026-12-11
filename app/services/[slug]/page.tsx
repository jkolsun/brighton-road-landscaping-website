'use client'

import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import Slideshow from '@/components/Slideshow'
import LoopVideo from '@/components/LoopVideo'

type Media =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'video'; clip: string; alt: string }
  | { kind: 'slides'; slides: { src: string; label?: string }[] }

type Section = { id: string; title: string; content: string[]; features?: string[]; media: Media }

type Service = {
  name: string
  tagline: string
  heroMedia: Media
  sections: Section[]
  work?: { src: string; alt: string }[]
  serviceArea: string
}

const W = '/images/work/'

const services: Record<string, Service> = {
  hardscaping: {
    name: 'Hardscaping',
    tagline: 'Paver patios, walkways, retaining walls and stone steps, built from the base up.',
    heroMedia: { kind: 'video', clip: 'patio-wall-walk', alt: 'Walking along a new paver patio and block retaining wall' },
    sections: [
      {
        id: 'patios',
        title: 'Paver Patios',
        content: [
          'A patio is only as good as what is under it. We dig out the old ground, grade it and build up a compacted stone base before a single paver goes down, so the surface stays flat and the joints stay tight for years.',
          'From there it is your design: pavers, brick or natural stone, a border in a contrasting color, seat walls, fireplaces, and steps built into the patio instead of added on after. We help you pick the materials and lay it out to fit the house and the yard.',
        ],
        features: ['Pavers, brick and natural stone', 'Seat walls and built-in steps', 'Contrasting borders', 'Compacted stone base'],
        media: {
          kind: 'slides',
          slides: [
            { src: W + 'patio-gray-seat-wall-steps.jpg' },
            { src: W + 'patio-gray-corner-steps.jpg' },
            { src: W + 'patio-tan-seat-wall-steps.jpg' },
            { src: W + 'patio-tan-from-deck.jpg' },
            { src: W + 'patio-gray-evening.jpg' },
          ],
        },
      },
      {
        id: 'walkways',
        title: 'Walkways & Front Entries',
        content: [
          'A walkway sets the first impression of the house. We build curved and straight paths, front stoops and landings in pavers or flagstone, edged with a border so the lines stay crisp.',
          'Along driveways and the sides of the house we can build a channel drain right into the walk, so rainwater has somewhere to go instead of sitting on the pavers.',
        ],
        features: ['Curved and straight paths', 'Front stoops and landings', 'Pavers or flagstone', 'Built-in channel drains'],
        media: { kind: 'video', clip: 'walkway-curved', alt: 'A finished curved paver walkway with a dark border' },
      },
      {
        id: 'retaining-walls',
        title: 'Retaining Walls',
        content: [
          'A retaining wall holds back a slope and turns it into yard you can use. We set the first course on a compacted base and backfill behind it with clean stone and filter fabric, so water drains through instead of pushing on the wall.',
          'Walls can be capped for seating, stepped down a slope, or planted along the top for privacy.',
        ],
        features: ['Clean stone backfill and filter fabric', 'Drain pipe where the site needs it', 'Seat walls and wall caps', 'Planting along the top'],
        media: { kind: 'video', clip: 'retaining-wall', alt: 'A block retaining wall going up, with stone backfill and filter fabric behind it' },
      },
      {
        id: 'steps',
        title: 'Steps & Natural Stone',
        content: [
          'Natural stone steps suit a sloped yard better than anything poured. We set big flat stones and boulders into the hill on a stone base, so each step sits solid and does not rock. When a stone is too big to carry, the mini skid steer brings it in.',
          'We also build flagstone walkways and wide stone steps that tie into the patio or the front walk.',
        ],
        features: ['Boulder and slab steps', 'Flagstone walks and steps', 'Set on a stone base', 'Steps down from decks and doors'],
        media: { kind: 'video', clip: 'stone-steps', alt: 'Mini skid steer carrying a large flat stone to a set of natural stone steps' },
      },
      {
        id: 'drainage',
        title: 'Drainage & Grading',
        content: [
          'Water is what ruins a hardscape, so we plan for it from the start. Where a walkway or patio meets the driveway, a channel drain set flush with the pavers catches the runoff along its whole length and carries it away, so the walk stays dry and the base underneath stays solid.',
          'Around the yard we regrade low spots, run French drains and build river rock beds that move water away from the house instead of letting it sit.',
        ],
        features: ['Channel drains set flush with the pavers', 'French drains', 'Yard grading and regrading', 'River rock beds'],
        media: { kind: 'video', clip: 'channel-drain', alt: 'Crew setting a channel drain into a paver walkway beside the driveway' },
      },
    ],
    work: [
      { src: W + 'patio-gray-full.jpg', alt: 'Gray paver patio behind a brick house' },
      { src: W + 'walkway-curved-pavers.jpg', alt: 'Curved paver walkway with the crew finishing the grading' },
      { src: W + 'patio-gray-steps-close.jpg', alt: 'Built-in steps in a paver seat wall' },
      { src: W + 'walkway-flagstone-steps.jpg', alt: 'Flagstone walkway with wide stone steps' },
      { src: W + 'natural-stone-steps-from-deck.jpg', alt: 'Natural stone steps leading down from a deck' },
      { src: W + 'patio-tan-steps.jpg', alt: 'Tan paver patio with a seat wall and steps' },
      { src: W + 'front-stoop-and-walkway.jpg', alt: 'Paver front stoop and walkway at a stone house' },
      { src: W + 'patio-gray-seat-wall.jpg', alt: 'Paver seat wall along the edge of a patio' },
      { src: W + 'natural-stone-steps.jpg', alt: 'Natural stone steps set into a slope' },
      { src: W + 'patio-pool-1.jpg', alt: 'Paver patio around an above-ground pool' },
      { src: W + 'side-walkway-river-rock.jpg', alt: 'Side-yard paver walkway with a river rock border' },
      { src: W + 'patio-gray-steps-evening.jpg', alt: 'Patio steps at dusk' },
      { src: W + 'retaining-wall-building.jpg', alt: 'Retaining wall going up on a gravel base' },
      { src: W + 'patio-gray-along-fence.jpg', alt: 'Paver patio running along an iron fence' },
      { src: W + 'crew-setting-stone-steps.jpg', alt: 'Crew measuring and setting stone steps' },
      { src: W + 'patio-excavation.jpg', alt: 'Ground dug out and leveled for a new patio' },
      { src: W + 'walkway-channel-drain-driveway.jpg', alt: 'Channel drain along a new walkway beside the driveway' },
      { src: W + 'side-walkway-river-rock-2.jpg', alt: 'Side walkway with a river rock drainage bed' },
    ],
    serviceArea:
      'Our hardscape installation services are available throughout Plymouth Meeting, Conshohocken, Blue Bell, King of Prussia, Wayne, Bryn Mawr, Ardmore, Radnor, the Main Line, and the greater Montgomery County area. Whether you’re upgrading your home or enhancing a commercial property, we’ll guide you through design, materials, and build a finished product that adds lasting value to your property.',
  },

  'concrete-masonry': {
    name: 'Concrete & Masonry',
    tagline: 'Belgian block, poured concrete aprons, brick steps and block walls, set solid so they stay put.',
    heroMedia: { kind: 'video', clip: 'driveway-entrance', alt: 'A driveway entrance: poured concrete apron at the street, a band of Belgian block, and the paver drive beyond' },
    sections: [
      {
        id: 'belgian-block',
        title: 'Belgian Block',
        content: [
          'Belgian block is cut granite, the same stone that paves the oldest streets in Philadelphia, and it holds up for decades. We lay it as a band across driveway entrances, as a curb along the edge of a driveway, and as a border around beds and walkways.',
          'Every block is set in concrete and the joints are filled, so the line stays straight and the blocks stay put through freeze and thaw.',
        ],
        features: ['Driveway entrances and aprons', 'Driveway curbs', 'Bed and walkway borders', 'Set in concrete'],
        media: { kind: 'video', clip: 'belgian-block-border', alt: 'A Belgian block border set in mortar around a front bed' },
      },
      {
        id: 'concrete',
        title: 'Concrete',
        content: [
          'Concrete driveways, aprons, pads and walkways, poured over a compacted stone base and finished on site. Where a driveway meets the street, a poured apron takes the weight of every car that turns in and gives the edge a clean, finished line.',
          'Concrete is also what holds the rest of the work up: the footing under a row of Belgian block or a set of steps goes in first, so what sits on top never settles.',
        ],
        features: ['Driveways and aprons', 'Pads and walkways', 'Footings for steps and block', 'Compacted stone base'],
        media: { kind: 'image', src: W + 'concrete-apron.jpg', alt: 'New concrete apron at the street with a Belgian block band and a paver driveway behind it' },
      },
      {
        id: 'steps',
        title: 'Brick Steps & Landings',
        content: [
          'Brick and paver steps set in mortar turn a plain concrete stoop or patio into a finished entry. We snap the lines, set each tread and riser level, and build the steps to match the patio or walkway around them.',
        ],
        features: ['Steps set in mortar', 'Over existing concrete', 'Landings at doors', 'Matched to the patio'],
        media: { kind: 'video', clip: 'brick-steps-mortar', alt: 'Crew setting brick steps in mortar on a concrete patio beside the house' },
      },
      {
        id: 'walls',
        title: 'Seat Walls & Retaining Walls',
        content: [
          'Block walls built course by course on a compacted base: seat walls that frame a patio, retaining walls that hold back a slope, and caps glued down so they stay level and tight.',
          'Steps can be built right into the wall, so the patio, the wall and the steps read as one piece.',
        ],
        features: ['Seat walls', 'Retaining walls', 'Steps built into walls', 'Caps glued and level'],
        media: { kind: 'video', clip: 'seat-wall-build', alt: 'Crew building a curved seat wall around a new paver patio' },
      },
    ],
    work: [
      { src: W + 'belgian-block-apron.jpg', alt: 'Driveway entrance with stone pillars, a Belgian block band and a new concrete apron' },
      { src: W + 'belgian-block-border.jpg', alt: 'Belgian block border around a front bed' },
      { src: W + 'brick-steps-mortar.jpg', alt: 'Crew setting brick steps on a concrete patio' },
      { src: W + 'patio-tan-seat-wall-steps.jpg', alt: 'Finished brick steps and a seat wall on a tan paver patio' },
      { src: W + 'patio-gray-corner-steps.jpg', alt: 'Steps built into the corner of a block seat wall' },
      { src: W + 'retaining-wall-arborvitae.jpg', alt: 'Block retaining wall with new arborvitae planted behind it' },
      { src: W + 'patio-gray-side-steps.jpg', alt: 'Block seat wall and steps along the side of a patio' },
      { src: W + 'retaining-wall-building.jpg', alt: 'Retaining wall going up on a compacted gravel base' },
    ],
    serviceArea:
      'We build Belgian block, concrete and masonry throughout Plymouth Meeting, Conshohocken, Blue Bell, King of Prussia, Audubon, Fort Washington, Wayne, Bryn Mawr, Ardmore, Radnor and the rest of the Main Line, on its own or as part of a new patio, walkway or driveway.',
  },

  'landscape-design': {
    name: 'Landscape Design',
    tagline: 'Planting plans drawn to scale before we dig, then planted by our own crew.',
    heroMedia: { kind: 'image', src: '/images/projects/landscape-design-build-hero.jpg', alt: 'New planting bed with fresh black mulch and stepping stones' },
    sections: [
      {
        id: 'design',
        title: 'It Starts With a Plan',
        content: [
          'Every great landscape starts with a plan. At Brighton Road Landscaping, we sit down with you to understand how you actually want to live in your yard, then translate it into a clear, to-scale design using professional landscaping software. You will see exactly where every bed, walkway, tree and shrub belongs before a single shovel hits the ground.',
          'We account for sun, slope, drainage, and how your plantings will mature, so the design looks just as good in five years as it does on day one.',
        ],
        features: ['3D design software', 'Custom plant selection', 'Sun and drainage planning', 'Built to mature well'],
        media: {
          kind: 'slides',
          slides: [
            { src: W + 'planting-plan-sketch.jpg' },
            { src: '/images/projects/design-slide-1.jpg' },
            { src: '/images/projects/design-slide-2.jpg' },
            { src: '/images/projects/design-slide-3.jpg' },
            { src: '/images/projects/design-slide-4.jpg' },
            { src: '/images/projects/design-slide-5.jpg' },
          ],
        },
      },
      {
        id: 'planting',
        title: 'Planting & Seasonal Color',
        content: [
          'Shrubs, privacy screens, perennials and seasonal color, planted in clean beds with fresh edges and mulch. Arborvitae go in along fences and walls for privacy, and fall mums and annuals keep the front beds bright.',
        ],
        features: ['Shrubs and privacy screens', 'Perennials and annuals', 'Fall mums and seasonal color', 'Fresh edging and mulch'],
        media: { kind: 'video', clip: 'planting-mums', alt: 'Front bed planted with red, yellow, pink and orange mums' },
      },
      {
        id: 'install',
        title: 'Planted by the Crew That Drew It',
        content: [
          'The same team that drew your plan is the one excavating beds, amending soil, setting plants, and laying crisp, clean mulch or stone. As a local, family-owned business, we know Montgomery County’s soil, drainage, and weather firsthand, so every bed is built to thrive right here.',
          'The result is a finished landscape with clean lines and healthy plantings that lifts the curb appeal of your entire property.',
        ],
        media: { kind: 'image', src: '/images/projects/IMG_8149.JPG', alt: 'Finished landscape bed built by Brighton Road Landscaping' },
      },
    ],
    serviceArea:
      'We proudly design and install landscapes throughout Montgomery County and the Main Line, including Plymouth Meeting, Blue Bell, Conshohocken, King of Prussia, Audubon, Fort Washington, Wayne, Bryn Mawr, Ardmore, and Radnor. As a local, family-owned business, we understand the region’s soil, drainage, and weather conditions, ensuring every project is perfectly tailored to your environment.',
  },

  'seasonal-cleanups': {
    name: 'Seasonal Cleanups',
    tagline: 'Fall cleanups and leaf removal, spring cleanups and mulch.',
    heroMedia: { kind: 'image', src: '/images/seasonal.jpg', alt: 'Seasonal cleanup' },
    sections: [
      {
        id: 'fall',
        title: 'Fall Cleanup',
        content: [
          'Our fall cleanup removes all the leaves and sticks from your lawn, beds and borders, trims and prunes the plants and shrubs that need it, and clears storm debris. Your property is left clean and ready for the winter, and we also handle sprinkler system winterization.',
        ],
        features: ['Leaf removal', 'Stick cleanup', 'Trimming and pruning', 'Winter prep'],
        media: {
          kind: 'slides',
          slides: [
            { src: '/images/fall-ba1-before.jpg', label: 'Before: Leaf Removal' },
            { src: '/images/fall-ba1-after.jpg', label: 'After: Leaf Removal' },
            { src: '/images/fall-ba2-before.jpg', label: 'Before: Storm Debris' },
            { src: '/images/fall-ba2-after.jpg', label: 'After: Storm Debris' },
          ],
        },
      },
      {
        id: 'spring',
        title: 'Spring Cleanup',
        content: [
          'Our spring cleanups include all weeding, edging and installation of fresh mulch, as well as any trimming or pruning that is necessary, so every plant is ready to grow, bloom and thrive through the warm months.',
        ],
        features: ['Weeding and edging', 'Fresh mulch', 'Trimming and pruning', 'Bed cleanup'],
        media: {
          kind: 'slides',
          slides: [
            { src: '/images/projects/spring-slide-1.jpg' },
            { src: '/images/projects/spring-slide-2.jpg' },
            { src: '/images/projects/spring-slide-3.jpg' },
            { src: '/images/projects/spring-slide-4.jpg' },
            { src: '/images/projects/spring-slide-5.jpg' },
            { src: '/images/projects/spring-slide-6.jpg' },
          ],
        },
      },
    ],
    serviceArea:
      'We proudly perform seasonal cleanups in Plymouth Meeting, Conshohocken, Blue Bell, King of Prussia, Audubon, Fort Washington, Wayne, Bryn Mawr, Ardmore, Radnor, and across the Main Line. With Brighton Road Landscaping, your property will always be ready for every season.',
  },
}

function MediaFill({ media, priority = false }: { media: Media; priority?: boolean }) {
  if (media.kind === 'slides') return <Slideshow slides={media.slides} />
  if (media.kind === 'video')
    return (
      <LoopVideo
        src={`/media/${media.clip}.mp4`}
        poster={`/media/${media.clip}.jpg`}
        label={media.alt}
        eager={priority}
        className="absolute inset-0 w-full h-full object-cover"
      />
    )
  return <Image src={media.src} alt={media.alt} fill priority={priority} className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
}

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = services[slug as string]

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-display text-gray-900 mb-4">Service Not Found</h1>
          <Link href="/services" className="text-green-700 hover:text-green-600">
            Return to Services
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Hero: tall media (it is all shot on phones, so it is portrait) beside the title */}
      <section className="relative bg-green-800 text-white md:grid md:grid-cols-2 md:min-h-[calc(100svh-96px)]">
        <div className="relative h-[72svh] min-h-[460px] md:h-auto md:order-2 overflow-hidden">
          <MediaFill media={service.heroMedia} priority />
          <div className="absolute inset-0 bg-gradient-to-t from-green-900 from-10% via-green-900/75 via-55% to-green-900/0 md:hidden" />
        </div>
        <div className="absolute md:static inset-x-0 bottom-0 z-10 px-6 pb-10 md:p-16 lg:p-20 flex flex-col justify-end md:justify-center">
          <h1 className="font-display leading-[0.88] text-6xl md:text-7xl lg:text-8xl">{service.name}</h1>
          <p className="text-white/85 text-lg md:text-2xl mt-5 max-w-xl leading-snug">{service.tagline}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/quote" className="w-full sm:w-auto bg-white hover:bg-green-50 text-green-800 px-8 py-3 md:py-4 rounded-lg font-semibold text-base md:text-lg transition-colors inline-flex items-center justify-center text-center">Get a Free Quote</Link>
            <a href="tel:4845351936" className="w-full sm:w-auto border-2 border-white/70 text-white hover:bg-white/10 px-8 py-[10px] md:py-[14px] rounded-lg font-semibold text-base md:text-lg transition-colors inline-flex items-center justify-center text-center">Call (484) 535-1936</a>
          </div>
          {service.sections.length > 2 && (
            <nav aria-label={`${service.name} sections`} className="mt-8 flex flex-wrap gap-x-6 text-white/80">
              {service.sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="inline-block py-2.5 underline underline-offset-4 decoration-white/30 hover:decoration-white hover:text-white transition-colors">{s.title}</a>
              ))}
            </nav>
          )}
        </div>
      </section>

      {service.sections.map((section, index) => {
        const mediaRight = index % 2 === 0
        return (
          <section key={section.id} id={section.id} className={index % 2 === 0 ? 'bg-white' : 'bg-[#f4f3ef]'}>
            <div className="grid md:grid-cols-2">
              <div className={`flex items-center p-6 py-12 md:p-12 lg:p-20 ${mediaRight ? '' : 'md:order-2'}`}>
                <div className="max-w-xl">
                  <h2 className="text-4xl md:text-6xl font-display text-gray-900 leading-[0.95] mb-6">{section.title}</h2>
                  {section.content.map((c, i) => (
                    <p key={i} className="text-lg md:text-xl text-gray-700 leading-relaxed mb-5">{c}</p>
                  ))}
                  {section.features && (
                    <ul className="grid sm:grid-cols-2 border-t border-gray-300 mt-7">
                      {section.features.map((f) => (
                        <li key={f} className="py-3 border-b border-gray-300 sm:odd:pr-4 text-gray-800 font-medium">{f}</li>
                      ))}
                    </ul>
                  )}
                  <Link href="/quote" className="mt-8 bg-green-700 hover:bg-green-600 text-white px-8 py-3 md:py-4 rounded-lg font-semibold text-base md:text-lg transition-colors inline-flex items-center justify-center text-center">Get a Quote</Link>
                </div>
              </div>
              <div className={`relative aspect-[4/5] md:aspect-auto md:min-h-[720px] overflow-hidden ${mediaRight ? 'md:order-2' : ''}`}>
                <MediaFill media={section.media} />
              </div>
            </div>
          </section>
        )
      })}

      {service.work && (
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-12">
              <h2 className="text-4xl md:text-6xl font-display text-gray-900 leading-[0.95]">Recent {service.name.toLowerCase()} work</h2>
              <Link href="/gallery" className="inline-block py-2 font-semibold text-green-700 underline underline-offset-4 decoration-green-700/30 hover:decoration-green-700 text-lg">See the full gallery</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {service.work.map((w) => (
                <div key={w.src} className="relative aspect-[3/4] overflow-hidden rounded-md bg-gray-200">
                  <Image src={w.src} alt={w.alt} fill className="object-cover" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-green-50 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-display text-gray-900 mb-6">Serving Montgomery County, PA</h2>
          <p className="text-lg text-gray-700 leading-relaxed">{service.serviceArea}</p>
        </div>
      </section>

      <Footer />
    </>
  )
}
