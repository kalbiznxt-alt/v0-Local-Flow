'use client'

import { motion } from 'framer-motion'
import { Reveal } from '@/components/motion-primitives'
import { X, Check } from 'lucide-react'

const before = [
  'Enquiries slip through while you&apos;re on the job',
  'Quotes go cold because no one chased them',
  'An outdated site that nobody can find on Google',
  'Reviews you keep meaning to ask for',
  'No idea where this month&apos;s leads came from',
]

const after = [
  'Every enquiry answered within seconds, automatically',
  'Quotes followed up until you get a yes or no',
  'A fast site that ranks and converts on mobile',
  'A steady stream of fresh 5-star reviews',
  'A clear inbox showing exactly what&apos;s working',
]

export function BeforeAfter() {
  return (
    <section className="px-4 py-24 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              The difference
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Same trade. Completely different month.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <Reveal y={28}>
            <div className="h-full rounded-3xl border border-border bg-card p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                  <X className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-semibold text-ink">Before</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {before.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/60" />
                    <span dangerouslySetInnerHTML={{ __html: b }} />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12} y={28}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-brand/30 bg-brand-soft/40 p-7 sm:p-8">
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/15 blur-2xl"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-brand-foreground">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-semibold text-ink">
                  After Local Flow
                </h3>
              </div>
              <ul className="mt-6 space-y-4">
                {after.map((a) => (
                  <li
                    key={a}
                    className="flex items-start gap-3 text-sm font-medium leading-relaxed text-ink"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span dangerouslySetInnerHTML={{ __html: a }} />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
