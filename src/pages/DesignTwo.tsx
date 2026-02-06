import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const columns = [
  {
    title: 'Unified desk',
    copy: 'Switch between Nano Banana Pro, Flux 2, gpt-image-1.5, and Seedream without breaking flow.',
  },
  {
    title: 'Editorial control',
    copy: 'Layer prompts, image references, and style guides like a magazine art director.',
  },
  {
    title: 'Production ready',
    copy: 'Deliver social sets, product shots, and campaign assets from one workspace.',
  },
]

const featureRows = [
  {
    title: 'Issue-ready workflows',
    copy: 'Pin drafts, notes, and references in a single spread to keep review cycles calm and fast.',
  },
  {
    title: 'Editorial guardrails',
    copy: 'Lock typography, aspect ratios, and palettes so every export ships on brand.',
  },
  {
    title: 'Studio analytics',
    copy: 'Track which models, prompts, and variations land best with your audience.',
  },
  {
    title: 'Version stacks',
    copy: 'Rewind any exploration and publish the strongest sequence without re-rendering.',
  },
]

const pricingTiers = [
  {
    name: 'Studio Lite',
    price: '$89',
    note: 'Per seat / month',
    highlights: ['2 model lanes', '50 monthly exports', 'Shared moodboard'],
  },
  {
    name: 'Editorial',
    price: '$189',
    note: 'Per seat / month',
    highlights: [
      'All four models',
      'Unlimited exports',
      'Brand guide lockups',
    ],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    note: 'Annual agreement',
    highlights: ['Dedicated concierge', 'Private model tuning', 'Security review'],
  },
]

const faqs = [
  {
    q: 'Do all plans include every model?',
    a: 'Yes. Nano Banana Pro, Flux 2, gpt-image-1.5, and Seedream are available on every tier.',
  },
  {
    q: 'Can we lock brand typography and palettes?',
    a: 'Editorial guardrails let you pin fonts, grids, and color systems.',
  },
  {
    q: 'Is there a team review flow?',
    a: 'Comments, approvals, and version stacks keep reviews tidy.',
  },
]

export default function DesignTwo() {
  return (
    <div className="d3-organic min-h-screen px-6 py-10">
      <div className="absolute inset-0 noise" />
      <div className="d3-blob" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="flex items-center justify-between border-b border-black/10 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-[#c14d2c]">
              T4 Canvas
            </p>
            <h1
              className="mt-2 text-4xl font-semibold"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              Editorial power for image teams.
            </h1>
          </div>
          <nav
            className="flex gap-4 text-xs uppercase tracking-[0.35em]"
            style={{ fontFamily: 'Work Sans, sans-serif' }}
          >
            <Link to="/1">01</Link>
            <Link to="/2">02</Link>
            <Link to="/3">03</Link>
            <Link to="/4">04</Link>
          </nav>
        </header>

        <main className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="text-sm uppercase tracking-[0.4em] text-black/60"
              style={{ fontFamily: 'Work Sans, sans-serif' }}
            >
              The studio issue
            </p>
            <h2
              className="mt-6 text-5xl font-semibold leading-tight"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              The only image generator you need on staff.
            </h2>
            <p
              className="mt-6 text-lg text-black/70"
              style={{ fontFamily: 'Work Sans, sans-serif' }}
            >
              Built like a creative desk: multiple models, one pricing line, no
              tool switching. T4 Canvas keeps every draft, every reference, and
              every variation in a single, elegant spread.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="border border-black bg-black px-6 py-3 text-sm font-semibold text-[#f5f1e8]">
                Request a preview
              </button>
              <button className="border border-black/40 px-6 py-3 text-sm font-semibold">
                Download the media kit
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="border border-black/10 bg-white/60 p-6"
            style={{ fontFamily: 'Work Sans, sans-serif' }}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.4em] text-black/60">
                Model index
              </p>
              <span className="text-xs uppercase tracking-[0.3em] text-[#c14d2c]">
                Flat fee
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {['Nano Banana Pro', 'Flux 2', 'gpt-image-1.5', 'Seedream'].map(
                (model) => (
                  <div key={model} className="flex items-center justify-between">
                    <span>{model}</span>
                    <span className="text-sm text-black/60">Included</span>
                  </div>
                ),
              )}
            </div>
            <div className="mt-8 border-t border-black/10 pt-4 text-sm text-black/60">
              Issue 01 · Release February 2026
            </div>
          </motion.div>
        </main>

        <section className="mt-14 grid gap-8 border-t border-black/10 pt-10 lg:grid-cols-3">
          {columns.map((item) => (
            <div key={item.title}>
              <h3
                className="text-xl font-semibold"
                style={{ fontFamily: 'Fraunces, serif' }}
              >
                {item.title}
              </h3>
              <p
                className="mt-3 text-sm text-black/70"
                style={{ fontFamily: 'Work Sans, sans-serif' }}
              >
                {item.copy}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-16 border-t border-black/10 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p
                className="text-xs uppercase tracking-[0.4em] text-black/60"
                style={{ fontFamily: 'Work Sans, sans-serif' }}
              >
                Features
              </p>
              <h3
                className="mt-3 text-3xl font-semibold"
                style={{ fontFamily: 'Fraunces, serif' }}
              >
                A newsroom built for image makers.
              </h3>
            </div>
            <button className="border border-black/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em]">
              View workflow
            </button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featureRows.map((feature) => (
              <div
                key={feature.title}
                className="border border-black/10 bg-white/70 p-6"
              >
                <h4
                  className="text-xl font-semibold"
                  style={{ fontFamily: 'Fraunces, serif' }}
                >
                  {feature.title}
                </h4>
                <p
                  className="mt-3 text-sm text-black/70"
                  style={{ fontFamily: 'Work Sans, sans-serif' }}
                >
                  {feature.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-black/10 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p
                className="text-xs uppercase tracking-[0.4em] text-black/60"
                style={{ fontFamily: 'Work Sans, sans-serif' }}
              >
                Pricing
              </p>
              <h3
                className="mt-3 text-3xl font-semibold"
                style={{ fontFamily: 'Fraunces, serif' }}
              >
                One desk price. No model surprises.
              </h3>
            </div>
            <p
              className="text-sm text-black/60"
              style={{ fontFamily: 'Work Sans, sans-serif' }}
            >
              Annual billing saves 18%. Cancel anytime.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`border p-6 ${
                  tier.featured
                    ? 'border-black bg-black text-[#f5f1e8]'
                    : 'border-black/10 bg-white/70'
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <h4
                    className="text-xl font-semibold"
                    style={{ fontFamily: 'Fraunces, serif' }}
                  >
                    {tier.name}
                  </h4>
                  {tier.featured && (
                    <span className="text-xs uppercase tracking-[0.3em] text-[#f5f1e8]/70">
                      Most loved
                    </span>
                  )}
                </div>
                <div
                  className="mt-4 text-3xl font-semibold"
                  style={{ fontFamily: 'Fraunces, serif' }}
                >
                  {tier.price}
                </div>
                <p
                  className={`mt-1 text-xs uppercase tracking-[0.3em] ${
                    tier.featured ? 'text-[#f5f1e8]/70' : 'text-black/50'
                  }`}
                  style={{ fontFamily: 'Work Sans, sans-serif' }}
                >
                  {tier.note}
                </p>
                <div className="mt-6 space-y-2 text-sm">
                  {tier.highlights.map((highlight) => (
                    <div key={highlight}>{highlight}</div>
                  ))}
                </div>
                <button
                  className={`mt-6 w-full border px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] ${
                    tier.featured
                      ? 'border-[#f5f1e8]/60 text-[#f5f1e8]'
                      : 'border-black/40'
                  }`}
                >
                  {tier.featured ? 'Book a demo' : 'Start trial'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-black/10 pt-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="border border-black/10 bg-white/70 p-8">
              <p
                className="text-xs uppercase tracking-[0.4em] text-black/60"
                style={{ fontFamily: 'Work Sans, sans-serif' }}
              >
                FAQ
              </p>
              <h3
                className="mt-4 text-3xl font-semibold"
                style={{ fontFamily: 'Fraunces, serif' }}
              >
                Editorial answers, clearly stated.
              </h3>
              <div className="mt-8 space-y-6">
                {faqs.map((item) => (
                  <div key={item.q}>
                    <p className="text-sm text-black">{item.q}</p>
                    <p
                      className="mt-2 text-sm text-black/70"
                      style={{ fontFamily: 'Work Sans, sans-serif' }}
                    >
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-black bg-black p-8 text-[#f5f1e8]">
              <p
                className="text-xs uppercase tracking-[0.4em] text-[#f5f1e8]/70"
                style={{ fontFamily: 'Work Sans, sans-serif' }}
              >
                Preview
              </p>
              <h4
                className="mt-4 text-3xl font-semibold"
                style={{ fontFamily: 'Fraunces, serif' }}
              >
                Ready for the next issue?
              </h4>
              <p
                className="mt-4 text-sm text-[#f5f1e8]/80"
                style={{ fontFamily: 'Work Sans, sans-serif' }}
              >
                Book a guided walkthrough and launch your first editorial deck.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button className="border border-[#f5f1e8]/70 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em]">
                  Book a demo
                </button>
                <button className="border border-[#f5f1e8]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em]">
                  Talk to sales
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 border-t border-black/10 py-8">
          <div className="flex flex-wrap items-center justify-between gap-6 text-sm text-black/60">
            <div>
              <p
                className="text-xs uppercase tracking-[0.4em] text-[#c14d2c]"
                style={{ fontFamily: 'Work Sans, sans-serif' }}
              >
                T4 Canvas
              </p>
              <p
                className="mt-2 text-black/70"
                style={{ fontFamily: 'Work Sans, sans-serif' }}
              >
                Creative operations for image-first teams.
              </p>
            </div>
            <div
              className="flex flex-wrap gap-6 uppercase tracking-[0.3em]"
              style={{ fontFamily: 'Work Sans, sans-serif' }}
            >
              <a href="#">About</a>
              <a href="#">Careers</a>
              <a href="#">Support</a>
              <a href="#">Legal</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
