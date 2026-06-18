'use client'

import { Reveal } from '@/components/motion-primitives'

const values = [
  {
    title: 'We speak trade, not tech',
    body: 'No jargon, no 40-page strategy decks. Just plain talk about getting you more jobs.',
  },
  {
    title: 'Local, not offshore',
    body: 'Built and supported here in New Zealand, by someone who picks up the phone.',
  },
  {
    title: 'Results, not retainers',
    body: 'No lock-in contracts. We earn your business every month by booking you more work.',
  },
]

export function Founder() {
  return (
    <section id="why" className="px-4 py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
        <Reveal y={28} className="relative order-1">
          <div className="relative mx-auto max-w-sm">
            <div className="overflow-hidden rounded-3xl border border-border shadow-[0_40px_120px_-50px_rgb(0_0_0/0.45)]">
              <img
                src="/founder.png"
                alt="Local Flow Digital building a custom website and lead system at a workspace"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -right-3 bottom-6 rounded-2xl border border-border bg-background/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-6">
              <p className="font-display text-2xl italic text-brand">100%</p>
              <p className="text-xs text-muted-foreground">
                focused on local
                <br />
                service businesses
              </p>
            </div>
          </div>
        </Reveal>

        <div className="order-2">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Why Local Flow
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-4xl">
              Built by someone who&apos;s tired of watching good tradies lose to
              flashy marketing.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground">
              Local Flow Digital started with a simple frustration: the best
              plumber, sparky or landscaper in town often loses out to whoever
              has the slicker website and answers first. You shouldn&apos;t have
              to be a marketer to win the work you&apos;re great at. So we build
              the system that does it for you — quietly, reliably, in the
              background.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-border sm:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={0.15 + i * 0.07}>
                <div className="h-full bg-card p-5">
                  <h3 className="text-sm font-semibold text-ink">{v.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
