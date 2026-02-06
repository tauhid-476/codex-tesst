import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const models = [
  'Nano Banana Pro (Gemini)',
  'Flux 2',
  'gpt-image-1.5',
  'Seedream',
]

const metrics = [
  { label: 'Render queue', value: '0.9s avg' },
  { label: 'Concurrent canvases', value: '128' },
  { label: 'Monthly flat fee', value: '$39' },
]

const featureGrid = [
  {
    title: 'Multi-model chaining',
    copy: 'Blend outputs across Nano Banana Pro, Flux 2, gpt-image-1.5, and Seedream in a single run.',
  },
  {
    title: 'Prompt layers',
    copy: 'Stack directives, references, and camera intent with precise weighting controls.',
  },
  {
    title: 'Instant upscale',
    copy: 'Finish assets with studio-grade sharpness without leaving the cockpit.',
  },
  {
    title: 'Version vault',
    copy: 'Every render is saved, tagged, and retrievable for rapid remixing.',
  },
  {
    title: 'Live collab',
    copy: 'Invite teammates to review, annotate, and approve in real time.',
  },
  {
    title: 'Campaign presets',
    copy: 'Package styles, ratios, and prompts into repeatable system kits.',
  },
]

const workflow = [
  { step: '01', title: 'Map', copy: 'Load references, intent, and tone.' },
  { step: '02', title: 'Render', copy: 'Run multiple engines in parallel.' },
  { step: '03', title: 'Remix', copy: 'Blend outputs and upscale instantly.' },
  { step: '04', title: 'Ship', copy: 'Export full campaign packs.' },
]

const pricing = [
  {
    name: 'Studio',
    price: '$39',
    desc: 'Perfect for solo creators and indie studios.',
    perks: ['Unlimited generations', 'All four models', '3 team seats'],
  },
  {
    name: 'Agency',
    price: '$129',
    desc: 'For production teams shipping weekly campaigns.',
    perks: ['Priority queue', '12 team seats', 'Campaign presets'],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'Security, SLAs, and custom pipelines.',
    perks: ['Dedicated support', 'Private model hosting', 'Custom workflows'],
  },
]

export default function DesignOne() {
  return (
    <div className="d1-bg d1-grid min-h-screen overflow-hidden">
      <div className="noise absolute inset-0" />
      <header className="relative z-10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.4em] text-[#7cffd2]">
            <span className="h-2 w-2 rounded-full bg-[#7cffd2]" />
            T4 Canvas
          </div>
          <nav className="flex gap-4 text-xs uppercase tracking-[0.3em] text-white/60">
            <Link to="/1">01</Link>
            <Link to="/2">02</Link>
            <Link to="/3">03</Link>
            <Link to="/4">04</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 px-6 pb-16">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-sm uppercase tracking-[0.45em] text-white/60"
              style={{ fontFamily: 'Work Sans, sans-serif' }}
            >
              Command deck for image architects
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="mt-6 text-5xl font-semibold leading-tight text-white sm:text-6xl"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Build cinematic visuals across every frontier model.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg text-white/70"
              style={{ fontFamily: 'Work Sans, sans-serif' }}
            >
              T4 Canvas unifies Nano Banana Pro, Flux 2, gpt-image-1.5, and
              Seedream into one electric cockpit. Launch multi-model workflows,
              remix across canvases, and ship hero-grade assets in minutes.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <button className="rounded-full border border-[#7cffd2] bg-[#7cffd2] px-6 py-3 text-sm font-semibold text-[#041009] shadow-[0_0_25px_rgba(127,255,210,0.6)]">
                Start the live deck
              </button>
              <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white/80">
                Watch system tour
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur"
            style={{ fontFamily: 'Work Sans, sans-serif' }}
          >
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">
              Model rack
            </p>
            <div className="mt-6 space-y-4">
              {models.map((model) => (
                <div
                  key={model}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3"
                >
                  <span className="text-sm text-white/80">{model}</span>
                  <span className="rounded-full border border-[#7cffd2]/40 px-3 py-1 text-xs text-[#7cffd2]">
                    online
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 lg:grid-cols-3">
          {[
            'Batch generate variations at light speed.',
            'Precision prompts with layered control rigs.',
            'Unified asset library with instant remix.',
          ].map((text, index) => (
            <div
              key={text}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white/70"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-[#7cffd2]">
                Feature {index + 1}
              </p>
              <p className="mt-3 text-lg text-white">{text}</p>
            </div>
          ))}
        </div>

        <section className="mx-auto mt-20 max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-white/50">
                Feature stack
              </p>
              <h2
                className="mt-4 text-4xl font-semibold text-white"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                The full power grid.
              </h2>
            </div>
            <button className="rounded-full border border-[#7cffd2] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#7cffd2]">
              Compare models
            </button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featureGrid.map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <h3
                  className="text-xl text-white"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  {feature.title}
                </h3>
                <p
                  className="mt-3 text-sm text-white/70"
                  style={{ fontFamily: 'Work Sans, sans-serif' }}
                >
                  {feature.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-6xl">
          <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-white/50">
                  Workflow
                </p>
                <h2
                  className="mt-4 text-4xl font-semibold text-white"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  From prompt to campaign in four moves.
                </h2>
              </div>
              <button className="rounded-full bg-[#7cffd2] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#041009]">
                See live flow
              </button>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {workflow.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-xs uppercase tracking-[0.4em] text-[#7cffd2]">
                    {item.step}
                  </p>
                  <p
                    className="mt-3 text-lg text-white"
                    style={{ fontFamily: 'Orbitron, sans-serif' }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="mt-2 text-sm text-white/70"
                    style={{ fontFamily: 'Work Sans, sans-serif' }}
                  >
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-white/50">
                Pricing
              </p>
              <h2
                className="mt-4 text-4xl font-semibold text-white"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                Flat fee, full access.
              </h2>
            </div>
            <p
              className="text-sm text-white/70"
              style={{ fontFamily: 'Work Sans, sans-serif' }}
            >
              All plans include every model and unlimited generations.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricing.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl border p-6 ${
                  plan.highlight
                    ? 'border-[#7cffd2] bg-[#0b1a14] shadow-[0_0_35px_rgba(127,255,210,0.25)]'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">
                  {plan.name}
                </p>
                <p
                  className="mt-4 text-3xl text-white"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  {plan.price}
                  {plan.price !== 'Custom' && (
                    <span className="text-sm text-white/60"> /month</span>
                  )}
                </p>
                <p
                  className="mt-3 text-sm text-white/70"
                  style={{ fontFamily: 'Work Sans, sans-serif' }}
                >
                  {plan.desc}
                </p>
                <ul
                  className="mt-5 space-y-2 text-sm text-white/70"
                  style={{ fontFamily: 'Work Sans, sans-serif' }}
                >
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#7cffd2]" />
                      {perk}
                    </li>
                  ))}
                </ul>
                <button
                  className={`mt-6 w-full rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] ${
                    plan.highlight
                      ? 'bg-[#7cffd2] text-[#041009]'
                      : 'border border-white/20 text-white'
                  }`}
                >
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-6xl">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-white/50">
                  Proof
                </p>
                <h2
                  className="mt-4 text-4xl font-semibold text-white"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  Teams ship faster with T4 Canvas.
                </h2>
              </div>
              <p className="text-sm text-white/60">
                4.9 average rating from 1,200 studios.
              </p>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {[
                {
                  quote:
                    'Our campaign pipeline dropped from days to hours. The multi-model chaining is unreal.',
                  name: 'Lena Park',
                  title: 'Creative Director, Fieldline',
                },
                {
                  quote:
                    'The cockpit view is addictive. We can iterate across four styles without leaving the workspace.',
                  name: 'Omar Singh',
                  title: 'Brand Studio Lead, Orbit',
                },
                {
                  quote:
                    'T4 Canvas became our daily production desk for everything from social to out-of-home.',
                  name: 'Mara Chen',
                  title: 'Head of Design, Kinetic',
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-3xl border border-white/10 bg-black/40 p-6"
                >
                  <p
                    className="text-base text-white/80"
                    style={{ fontFamily: 'Work Sans, sans-serif' }}
                  >
                    “{item.quote}”
                  </p>
                  <p className="mt-4 text-sm text-white">
                    {item.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl border border-white/10 bg-black/50 p-8">
              <p className="text-sm uppercase tracking-[0.4em] text-white/50">
                FAQ
              </p>
              <h2
                className="mt-4 text-4xl font-semibold text-white"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                Answers from the control room.
              </h2>
              <div className="mt-8 space-y-6">
                {[
                  {
                    q: 'Does every plan include all four models?',
                    a: 'Yes. Every subscription unlocks Nano Banana Pro, Flux 2, gpt-image-1.5, and Seedream with unlimited sessions.',
                  },
                  {
                    q: 'Can we collaborate in real time?',
                    a: 'Live cursors, comments, and approval flows are built into every workspace.',
                  },
                  {
                    q: 'How does billing work?',
                    a: 'A single flat fee per month per workspace with no usage spikes or per-render charges.',
                  },
                ].map((item) => (
                  <div key={item.q}>
                    <p className="text-sm text-white">{item.q}</p>
                    <p
                      className="mt-2 text-sm text-white/70"
                      style={{ fontFamily: 'Work Sans, sans-serif' }}
                    >
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#7cffd2]/30 bg-[#0b1a14] p-8">
              <p className="text-sm uppercase tracking-[0.4em] text-white/60">
                Launch
              </p>
              <h3
                className="mt-4 text-3xl text-white"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                Ready to activate the grid?
              </h3>
              <p
                className="mt-4 text-sm text-white/70"
                style={{ fontFamily: 'Work Sans, sans-serif' }}
              >
                Get a personalized onboarding and start generating on day one.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button className="rounded-full bg-[#7cffd2] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#041009]">
                  Book a demo
                </button>
                <button className="rounded-full border border-white/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                  Talk to sales
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 text-sm text-white/60">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-[#7cffd2]">
            <span className="h-2 w-2 rounded-full bg-[#7cffd2]" />
            T4 Canvas
          </div>
          <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.3em]">
            <span>Security</span>
            <span>Docs</span>
            <span>Status</span>
            <span>Careers</span>
          </div>
          <span>© 2026 T4 Canvas. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}
