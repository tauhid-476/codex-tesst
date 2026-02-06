import { Link } from 'react-router-dom'

const designs = [
  {
    path: '/1',
    title: 'Hypergrid Control Room',
    description: 'Neon terminals, holographic rails, electric gridlines.',
  },
  {
    path: '/2',
    title: 'Editorial Atelier',
    description: 'Print-inspired spreads with decisive typography.',
  },
  {
    path: '/3',
    title: 'Blueprint Lab',
    description: 'Industrial grid with technical annotations.',
  },
  {
    path: '/4',
    title: 'Deco Gallery',
    description: 'Gilded geometry and evening glamour.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050508] text-white px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.4em] text-[#7f8bff]">
            T4 Canvas
          </p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
            Four Bold Visual Systems
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70">
            Navigate to each route to preview four distinct marketing pages, each
            with its own typographic voice, layout system, and atmosphere.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {designs.map((design) => (
            <Link
              key={design.path}
              to={design.path}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-white/30"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{design.title}</h2>
                <span className="text-xs uppercase tracking-[0.3em] text-white/60">
                  {design.path}
                </span>
              </div>
              <p className="mt-3 text-sm text-white/70">
                {design.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
