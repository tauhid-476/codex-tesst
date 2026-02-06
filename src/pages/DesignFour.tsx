import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const tiers = [
  { title: 'Studio', detail: 'For creative leads and solo directors.' },
  { title: 'Agency', detail: 'For multi-team production rooms.' },
  { title: 'Enterprise', detail: 'For global brand systems.' },
]

const featureRows = [
  {
    title: 'Gallery-grade outputs',
    copy: 'Curate hero assets with museum-quality finishing and gloss.',
  },
  {
    title: 'Signature palettes',
    copy: 'Lock gold-leaf tones and cinematic shadows across campaigns.',
  },
  {
    title: 'Director reviews',
    copy: 'Approve sequences with annotated frames and approval notes.',
  },
  {
    title: 'Export suites',
    copy: 'Deliver web, print, and OOH kits in a single export pass.',
  },
]

const pricingTiers = [
  {
    name: 'Salon',
    price: '$99',
    note: 'Per studio / month',
    highlights: ['Unlimited renders', 'All four models', 'Signature presets'],
  },
  {
    name: 'Gallery',
    price: '$219',
    note: 'Per studio / month',
    highlights: ['Priority queue', 'Team approvals', 'Concierge support'],
    featured: true,
  },
  {
    name: 'House',
    price: 'Custom',
    note: 'Annual agreement',
    highlights: ['Dedicated producer', 'Private hosting', 'Custom SLAs'],
  },
]

const faqs = [
  {
    q: 'Is every model included in each tier?',
    a: 'Yes. Nano Banana Pro, Flux 2, gpt-image-1.5, and Seedream are included.',
  },
  {
    q: 'Can we align on a single visual signature?',
    a: 'Signature presets keep palettes, typography, and output ratios aligned.',
  },
  {
    q: 'Do you offer white-glove onboarding?',
    a: 'Gallery and House tiers include dedicated onboarding and launch support.',
  },
]

export default function DesignFour() {
  return (
    <div className="d5-deco min-h-screen px-6 py-12">
      <div className="noise absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p
              className="text-xs uppercase tracking-[0.5em] text-[#f7d99a]"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              T4 Canvas
            </p>
            <h1
              className="mt-3 text-4xl font-semibold"
              style={{ fontFamily: 'Bodoni Moda, serif' }}
            >
              The gilded hall for image mastery.
            </h1>
          </div>
          <nav
            className="flex gap-4 text-xs uppercase tracking-[0.3em] text-[#f7d99a]/70"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            <Link to="/1">01</Link>
            <Link to="/2">02</Link>
            <Link to="/3">03</Link>
            <Link to="/4">04</Link>
          </nav>
        </header>

        <main className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="deco-border rounded-3xl bg-[#0f0c08]/70 p-10"
          >
            <p
              className="text-xs uppercase tracking-[0.4em] text-[#f7d99a]/70"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Unlimited residency
            </p>
            <h2
              className="mt-5 text-5xl leading-tight"
              style={{ fontFamily: 'Bodoni Moda, serif' }}
            >
              One monthly fee. Every model. Every masterpiece.
            </h2>
            <p
              className="mt-6 text-base text-[#f6e6c6]/80"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              T4 Canvas brings Nano Banana Pro, Flux 2, gpt-image-1.5, and
              Seedream into a single, luxurious studio. Orchestrate campaigns
              with cinematic polish and effortless control.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-[#f7d99a] px-6 py-3 text-sm font-semibold text-[#1a140d]">
                Reserve your seat
              </button>
              <button className="rounded-full border border-[#f7d99a]/60 px-6 py-3 text-sm font-semibold text-[#f7d99a]">
                Schedule a tour
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="grid gap-6"
          >
            {tiers.map((tier) => (
              <div
                key={tier.title}
                className="deco-border rounded-3xl bg-[#0f0c08]/70 p-6"
              >
                <h3
                  className="text-2xl"
                  style={{ fontFamily: 'Bodoni Moda, serif' }}
                >
                  {tier.title}
                </h3>
                <p
                  className="mt-2 text-sm text-[#f6e6c6]/70"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {tier.detail}
                </p>
              </div>
            ))}
            <div className="rounded-3xl border border-[#f7d99a]/40 bg-[#0f0c08]/60 p-6">
              <p
                className="text-xs uppercase tracking-[0.35em] text-[#f7d99a]/60"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                The collection
              </p>
              <p
                className="mt-3 text-sm text-[#f6e6c6]/80"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Nano Banana Pro · Flux 2 · gpt-image-1.5 · Seedream
              </p>
            </div>
          </motion.div>
        </main>

        <section className="mt-16 border-t border-[#f7d99a]/20 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p
                className="text-xs uppercase tracking-[0.4em] text-[#f7d99a]/70"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Features
              </p>
              <h3
                className="mt-3 text-3xl font-semibold text-[#f6e6c6]"
                style={{ fontFamily: 'Bodoni Moda, serif' }}
              >
                A curated atelier for modern campaigns.
              </h3>
            </div>
            <button className="rounded-full border border-[#f7d99a]/60 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#f7d99a]">
              View curation
            </button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featureRows.map((feature) => (
              <div
                key={feature.title}
                className="deco-border rounded-3xl bg-[#0f0c08]/70 p-6"
              >
                <h4
                  className="text-xl text-[#f6e6c6]"
                  style={{ fontFamily: 'Bodoni Moda, serif' }}
                >
                  {feature.title}
                </h4>
                <p
                  className="mt-3 text-sm text-[#f6e6c6]/70"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {feature.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-[#f7d99a]/20 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p
                className="text-xs uppercase tracking-[0.4em] text-[#f7d99a]/70"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Pricing
              </p>
              <h3
                className="mt-3 text-3xl font-semibold text-[#f6e6c6]"
                style={{ fontFamily: 'Bodoni Moda, serif' }}
              >
                One gallery fee. Every masterpiece.
              </h3>
            </div>
            <p
              className="text-sm text-[#f6e6c6]/70"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Annual billing saves 20%. Cancel anytime.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`deco-border rounded-3xl p-6 ${
                  tier.featured ? 'bg-[#140f08]' : 'bg-[#0f0c08]/70'
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <h4
                    className="text-xl text-[#f6e6c6]"
                    style={{ fontFamily: 'Bodoni Moda, serif' }}
                  >
                    {tier.name}
                  </h4>
                  {tier.featured && (
                    <span className="text-xs uppercase tracking-[0.3em] text-[#f7d99a]">
                      Featured
                    </span>
                  )}
                </div>
                <div
                  className="mt-4 text-3xl text-[#f6e6c6]"
                  style={{ fontFamily: 'Bodoni Moda, serif' }}
                >
                  {tier.price}
                </div>
                <p
                  className="mt-1 text-xs uppercase tracking-[0.3em] text-[#f6e6c6]/60"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {tier.note}
                </p>
                <div
                  className="mt-6 space-y-2 text-sm text-[#f6e6c6]/80"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {tier.highlights.map((highlight) => (
                    <div key={highlight}>{highlight}</div>
                  ))}
                </div>
                <button
                  className={`mt-6 w-full rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] ${
                    tier.featured
                      ? 'bg-[#f7d99a] text-[#1a140d]'
                      : 'border border-[#f7d99a]/60 text-[#f7d99a]'
                  }`}
                >
                  {tier.featured ? 'Reserve gallery' : 'Start residency'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-[#f7d99a]/20 pt-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="deco-border rounded-3xl bg-[#0f0c08]/70 p-8">
              <p
                className="text-xs uppercase tracking-[0.4em] text-[#f7d99a]/70"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                FAQ
              </p>
              <h3
                className="mt-4 text-3xl text-[#f6e6c6]"
                style={{ fontFamily: 'Bodoni Moda, serif' }}
              >
                Curator answers, written in gold.
              </h3>
              <div className="mt-8 space-y-6">
                {faqs.map((item) => (
                  <div key={item.q}>
                    <p className="text-sm text-[#f6e6c6]">{item.q}</p>
                    <p
                      className="mt-2 text-sm text-[#f6e6c6]/70"
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="deco-border rounded-3xl bg-[#140f08] p-8">
              <p
                className="text-xs uppercase tracking-[0.4em] text-[#f7d99a]"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Reserve
              </p>
              <h4
                className="mt-4 text-3xl text-[#f6e6c6]"
                style={{ fontFamily: 'Bodoni Moda, serif' }}
              >
                Ready for your private showing?
              </h4>
              <p
                className="mt-4 text-sm text-[#f6e6c6]/70"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Schedule a walkthrough and build your next campaign in a week.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button className="rounded-full bg-[#f7d99a] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#1a140d]">
                  Book a viewing
                </button>
                <button className="rounded-full border border-[#f7d99a]/60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#f7d99a]">
                  Talk to curator
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 border-t border-[#f7d99a]/20 py-8">
          <div className="flex flex-wrap items-center justify-between gap-6 text-sm text-[#f6e6c6]/70">
            <div>
              <p
                className="text-xs uppercase tracking-[0.4em] text-[#f7d99a]"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                T4 Canvas
              </p>
              <p
                className="mt-2 text-[#f6e6c6]/80"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                The art house for image-first studios.
              </p>
            </div>
            <div
              className="flex flex-wrap gap-6 uppercase tracking-[0.3em]"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              <a href="#">The house</a>
              <a href="#">Residencies</a>
              <a href="#">Support</a>
              <a href="#">Legal</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
