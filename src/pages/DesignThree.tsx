import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const specs = [
  { label: 'Model bandwidth', value: '4x engines' },
  { label: 'Session latency', value: '≤ 1.2s' },
  { label: 'Asset vault', value: 'Unified' },
]

const featureRows = [
  {
    title: 'Signal routing',
    copy: 'Route prompts, references, and variants through a single control bus.',
  },
  {
    title: 'Revision lockers',
    copy: 'Lock versions with approval stamps and roll back instantly.',
  },
  {
    title: 'Build telemetry',
    copy: 'Track outputs, latency, and usage with live engineering stats.',
  },
  {
    title: 'Unified export',
    copy: 'Package renders for web, print, and OOH with verified specs.',
  },
]

const pricingTiers = [
  {
    name: 'Draft',
    price: '$59',
    note: 'Per workspace / month',
    highlights: ['4 model lanes', 'Unlimited drafts', 'Audit trail'],
  },
  {
    name: 'Blueprint',
    price: '$149',
    note: 'Per workspace / month',
    highlights: ['Priority queue', 'Team review flow', 'Export presets'],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    note: 'Annual agreement',
    highlights: ['Dedicated support', 'Private hosting', 'Custom SLAs'],
  },
]

const faqs = [
  {
    q: 'Do all plans include every model?',
    a: 'Yes. Every tier ships with Nano Banana Pro, Flux 2, gpt-image-1.5, and Seedream.',
  },
  {
    q: 'Can we standardize specs for the whole team?',
    a: 'Blueprint presets keep ratios, color, and output rules consistent across projects.',
  },
  {
    q: 'Is there an audit trail?',
    a: 'Every render logs prompts, sources, and approvals for full traceability.',
  },
]

export default function DesignThree() {
  return (
    <div className="d4-blueprint min-h-screen px-6 py-10">
      <div className="noise absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p
              className="text-xs uppercase tracking-[0.5em] text-[#6bbdff]"
              style={{ fontFamily: 'IBM Plex Mono, monospace' }}
            >
              T4 Canvas
            </p>
            <h1
              className="mt-3 text-4xl font-semibold"
              style={{ fontFamily: 'Teko, sans-serif' }}
            >
              Blueprint your image ops stack.
            </h1>
          </div>
          <nav
            className="flex gap-4 text-xs uppercase tracking-[0.3em] text-white/60"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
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
            className="rounded-2xl border border-[#6bbdff]/30 bg-[#0b2741]/80 p-8"
          >
            <p
              className="text-xs uppercase tracking-[0.4em] text-[#6bbdff]"
              style={{ fontFamily: 'IBM Plex Mono, monospace' }}
            >
              Operations panel
            </p>
            <h2
              className="mt-5 text-5xl leading-tight"
              style={{ fontFamily: 'Teko, sans-serif' }}
            >
              One interface to run every model line.
            </h2>
            <p
              className="mt-5 text-base text-white/70"
              style={{ fontFamily: 'IBM Plex Mono, monospace' }}
            >
              T4 Canvas maps image generation like an engineering system. Track
              outputs, sync prompts, and deploy across all four engines in one
              command.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-[0.25em] text-[#6bbdff]">
              <span className="rounded-full border border-[#6bbdff]/40 px-4 py-2">
                Verified builds
              </span>
              <span className="rounded-full border border-[#6bbdff]/40 px-4 py-2">
                API ready
              </span>
              <span className="rounded-full border border-[#6bbdff]/40 px-4 py-2">
                Flat fee
              </span>
            </div>
            <button className="mt-8 w-fit rounded-full bg-[#6bbdff] px-6 py-3 text-sm font-semibold text-[#081a2b]">
              Deploy the lab
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="rounded-2xl border border-white/15 bg-white/5 p-6"
          >
            <p
              className="text-xs uppercase tracking-[0.4em] text-white/60"
              style={{ fontFamily: 'IBM Plex Mono, monospace' }}
            >
              System specs
            </p>
            <div className="mt-6 grid gap-4">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-white/10 bg-[#0b2741]/80 p-4"
                >
                  <p
                    className="text-xs uppercase tracking-[0.3em] text-white/50"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    {spec.label}
                  </p>
                  <p
                    className="mt-2 text-xl"
                    style={{ fontFamily: 'Teko, sans-serif' }}
                  >
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-white/10 pt-4 text-sm text-white/70">
              Nano Banana Pro · Flux 2 · gpt-image-1.5 · Seedream
            </div>
          </motion.div>
        </main>

        <section className="mt-16 border-t border-white/10 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p
                className="text-xs uppercase tracking-[0.4em] text-white/60"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                Features
              </p>
              <h3
                className="mt-3 text-3xl font-semibold text-white"
                style={{ fontFamily: 'Teko, sans-serif' }}
              >
                Blueprint-grade control at every step.
              </h3>
            </div>
            <button className="rounded-full border border-[#6bbdff]/60 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#6bbdff]">
              View workflow
            </button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featureRows.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-[#0b2741]/70 p-6"
              >
                <h4
                  className="text-xl text-white"
                  style={{ fontFamily: 'Teko, sans-serif' }}
                >
                  {feature.title}
                </h4>
                <p
                  className="mt-3 text-sm text-white/70"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  {feature.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-white/10 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p
                className="text-xs uppercase tracking-[0.4em] text-white/60"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                Pricing
              </p>
              <h3
                className="mt-3 text-3xl font-semibold text-white"
                style={{ fontFamily: 'Teko, sans-serif' }}
              >
                Predictable costs for every build cycle.
              </h3>
            </div>
            <p
              className="text-sm text-white/60"
              style={{ fontFamily: 'IBM Plex Mono, monospace' }}
            >
              Annual billing saves 15%. Cancel anytime.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border p-6 ${
                  tier.featured
                    ? 'border-[#6bbdff] bg-[#0b2741]'
                    : 'border-white/10 bg-[#0b2741]/60'
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <h4
                    className="text-xl text-white"
                    style={{ fontFamily: 'Teko, sans-serif' }}
                  >
                    {tier.name}
                  </h4>
                  {tier.featured && (
                    <span className="text-xs uppercase tracking-[0.3em] text-[#6bbdff]">
                      Core
                    </span>
                  )}
                </div>
                <div
                  className="mt-4 text-3xl text-white"
                  style={{ fontFamily: 'Teko, sans-serif' }}
                >
                  {tier.price}
                </div>
                <p
                  className="mt-1 text-xs uppercase tracking-[0.3em] text-white/60"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  {tier.note}
                </p>
                <div
                  className="mt-6 space-y-2 text-sm text-white/70"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  {tier.highlights.map((highlight) => (
                    <div key={highlight}>{highlight}</div>
                  ))}
                </div>
                <button
                  className={`mt-6 w-full rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] ${
                    tier.featured
                      ? 'bg-[#6bbdff] text-[#081a2b]'
                      : 'border border-white/20 text-white'
                  }`}
                >
                  {tier.featured ? 'Deploy now' : 'Start build'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-white/10 pt-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-white/10 bg-[#0b2741]/60 p-8">
              <p
                className="text-xs uppercase tracking-[0.4em] text-white/60"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                FAQ
              </p>
              <h3
                className="mt-4 text-3xl text-white"
                style={{ fontFamily: 'Teko, sans-serif' }}
              >
                Engineering answers, clearly labeled.
              </h3>
              <div className="mt-8 space-y-6">
                {faqs.map((item) => (
                  <div key={item.q}>
                    <p className="text-sm text-white">{item.q}</p>
                    <p
                      className="mt-2 text-sm text-white/70"
                      style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                    >
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#6bbdff]/40 bg-[#0b2741] p-8">
              <p
                className="text-xs uppercase tracking-[0.4em] text-[#6bbdff]"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                Deploy
              </p>
              <h4
                className="mt-4 text-3xl text-white"
                style={{ fontFamily: 'Teko, sans-serif' }}
              >
                Ready to blueprint your pipeline?
              </h4>
              <p
                className="mt-4 text-sm text-white/70"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                Book a system review and launch your first build in days.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button className="rounded-full bg-[#6bbdff] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#081a2b]">
                  Schedule review
                </button>
                <button className="rounded-full border border-white/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                  Talk to sales
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 border-t border-white/10 py-8">
          <div className="flex flex-wrap items-center justify-between gap-6 text-sm text-white/60">
            <div>
              <p
                className="text-xs uppercase tracking-[0.4em] text-[#6bbdff]"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                T4 Canvas
              </p>
              <p
                className="mt-2 text-white/70"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                System-first image operations for modern teams.
              </p>
            </div>
            <div
              className="flex flex-wrap gap-6 uppercase tracking-[0.3em]"
              style={{ fontFamily: 'IBM Plex Mono, monospace' }}
            >
              <a href="#">Docs</a>
              <a href="#">Security</a>
              <a href="#">Changelog</a>
              <a href="#">Support</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
