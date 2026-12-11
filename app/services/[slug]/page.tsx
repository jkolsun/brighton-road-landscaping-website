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
    ],
    serviceArea:
      'Our hardscape installation services are available throughout Plymouth Meeting, Conshohocken, Blue Bell, King of Prussia, Wayne, Bryn Mawr, Ardmore, Radnor, the Main Line, and the greater Montgomery County area. Whether you’re upgrading your home or enhancing a commercial property, we’ll guide you through design, materials, and build a finished product that adds lasting value to your property.',
  },

  'landscape-lighting': {
    name: 'Landscape Lighting',
    tagline: 'Path lights, wall lights and patio lighting, planned with the hardscape so the wiring goes in before the stone does.',
    heroMedia: { kind: 'image', src: W + 'lighting-path-night.jpg', alt: 'Path lights glowing along a walkway and planting bed at night' },
    sections: [
      {
        id: 'path-lighting',
        title: 'Path & Garden Lighting',
        content: [
          'Lights along a walkway make it safe to walk at night and let the plantings show after dark. We place path lights along walks, driveways and beds so the light lands where you walk, not in your eyes.',
          'Lighting can go into a brand new landscape or be added to the beds and walks you already have.',
        ],
        features: ['Walkway and driveway lights', 'Lights for beds and shrubs', 'Placed to avoid glare', 'New or existing landscapes'],
        media: { kind: 'image', src: W + 'lighting-path-detail.jpg', alt: 'Path lights in a hydrangea bed beside the driveway at night' },
      },
      {
        id: 'wall-lighting',
        title: 'Lighting Built Into Walls & Patios',
        content: [
          'Lights set under the cap of a seat wall or retaining wall wash the stone and the patio in soft light. Because we build the wall, the wiring runs while the wall goes up, so nothing shows when it is done.',
          'Planning a new patio or wall? Ask about lighting at the start and we will build it in.',
        ],
        features: ['Lights under wall caps', 'Seat wall and retaining wall lighting', 'Wiring run during the build', 'Planned with your patio'],
        media: { kind: 'image', src: W + 'lighting-seat-wall-dusk.jpg', alt: 'Lights built into a seat wall beside a paver patio at dusk' },
      },
    ],
    serviceArea:
      'We install landscape lighting throughout Plymouth Meeting, Conshohocken, Blue Bell, King of Prussia, Audubon, Fort Washington, Wayne, Bryn Mawr, Ardmore, Radnor and the rest of the Main Line, on its own or as part of a new patio, wall or walkway.',
  },

  'landscape-design': {
    name: 'Landscape Design & Build',
    tagline: 'From blueprint to backyard, designed and built in-house.',
    heroMedia: { kind: 'image', src: '/images/projects/landscape-design-build-hero.jpg', alt: 'New planting bed with fresh black mulch and stepping stones' },
    sections: [
      {
        id: 'design',
        title: 'It Starts With a Plan',
        content: [
          'Every great landscape starts with a plan. At Brighton Road Landscaping, we sit down with you to understand how you actually want to live in your yard, then translate it into a clear, to-scale design using professional landscaping software. You will see exactly where every bed, walkway, tree, shrub, and light belongs before a single shovel hits the ground.',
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
          'Because we design and install in-house, the same team that drew your plan is the one setting the plants, so nothing gets lost in translation.',
        ],
        features: ['Shrubs and privacy screens', 'Perennials and annuals', 'Fall mums and seasonal color', 'Fresh edging and mulch'],
        media: { kind: 'video', clip: 'planting-mums', alt: 'Front bed planted with red, yellow, pink and orange mums' },
      },
      {
        id: 'build',
        title: 'Designed and Built by One Crew',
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

  drainage: {
    name: 'Drainage & Grading',
    tagline: 'Channel drains, French drains and regrading that keep water off your patio and away from your house.',
    heroMedia: { kind: 'video', clip: 'channel-drain', alt: 'Crew setting a channel drain into a paver walkway' },
    sections: [
      {
        id: 'channel-drains',
        title: 'Channel Drains',
        content: [
          'Where a walkway or patio meets the driveway, water needs a way out. A channel drain is a grated trench set flush with the pavers that catches runoff along its whole length and carries it off, so the walk stays dry and the base underneath stays solid.',
          'We build them into new walkways and patios, or add them where water already pools.',
        ],
        features: ['Set flush with the pavers', 'Along driveways and garages', 'Paired with river rock beds', 'New or existing hardscapes'],
        media: {
          kind: 'slides',
          slides: [
            { src: W + 'walkway-channel-drain.jpg' },
            { src: W + 'walkway-channel-drain-driveway.jpg' },
            { src: W + 'porch-pavers-channel-drain.jpg' },
            { src: W + 'side-walkway-river-rock-2.jpg' },
          ],
        },
      },
      {
        id: 'grading',
        title: 'French Drains & Yard Grading',
        content: [
          'Standing water and soggy spots in your yard are more than an eyesore. They damage your lawn, your landscaping, and even your foundation. We install French drains and regrade problem areas to move water away from your home and keep your property dry.',
          'We check how water flows across your property, set the grade with a level, and build a solution made to handle heavy Pennsylvania rain, season after season.',
        ],
        features: ['French drain installation', 'Yard grading and regrading', 'Standing water fixes', 'Erosion control'],
        media: { kind: 'video', clip: 'grading-base', alt: 'Crew grading and leveling a stone base' },
      },
      {
        id: 'downspouts',
        title: 'Downspouts, Catch Basins & Dry Creek Beds',
        content: [
          'A complete drainage system manages water from the roof to the street. We handle downspout and gutter drainage, catch basins, and river rock beds that move runoff while looking good.',
          'Whether you have a wet basement, a flooded walkway, or a yard that never seems to dry out, we design and install the right fix.',
        ],
        features: ['Downspout and gutter drainage', 'Catch basins', 'River rock and dry creek beds', 'Foundation water protection'],
        media: { kind: 'image', src: W + 'side-walkway-river-rock.jpg', alt: 'River rock bed and channel drain beside a side-yard walkway' },
      },
      {
        id: 'irrigation',
        title: 'Irrigation & Sprinkler Systems',
        content: [
          'Once water is moving away from your home, the next step is getting it where your lawn and plantings need it. We design and install automatic sprinkler systems that water every zone (turf, beds and borders) on a schedule that fits the season.',
          'We also handle spring start-ups, summer adjustments, and fall winterizations so your system runs trouble-free year after year.',
        ],
        features: ['Automatic sprinkler systems', 'Zoned watering', 'Smart controllers', 'Spring start-up and winterization'],
        media: { kind: 'image', src: '/images/sprinkle.jpg', alt: 'Sprinkler head watering a front lawn' },
      },
    ],
    work: [
      { src: W + 'walkway-channel-drain-driveway.jpg', alt: 'Channel drain along a new walkway beside the driveway' },
      { src: W + 'porch-pavers-channel-drain.jpg', alt: 'Paver porch with a channel drain at the driveway edge' },
      { src: W + 'side-walkway-river-rock-2.jpg', alt: 'Side walkway with a river rock drainage bed' },
      { src: W + 'walkway-flagstone-patio.jpg', alt: 'Flagstone walk with a drain line running off to the lawn' },
    ],
    serviceArea:
      'Brighton Road Landscaping installs drainage and irrigation systems throughout Plymouth Meeting, Conshohocken, Blue Bell, King of Prussia, Audubon, Fort Washington, Wayne, Bryn Mawr, Ardmore, Radnor, and the greater Main Line. Our team understands the region’s soil and grading, so we build drainage that keeps your property dry and protected all year long.',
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
