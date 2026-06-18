'use client'

import { motion } from 'framer-motion'

const trades = [
  'Plumbers',
  'Electricians',
  'Landscapers',
  'Builders',
  'Cafés & Hospitality',
  'Cleaners',
  'Roofers',
  'Painters',
]

export function TrustStrip() {
  const row = [...trades, ...trades]
  return (
    <section className="border-y border-border bg-sand/60 py-7">
      <div className="mx-auto max-w-6xl px-4">
        <p className="mb-5 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Trusted by local service businesses across Aotearoa
        </p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <motion.div
            className="flex w-max gap-3"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          >
            {row.map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="whitespace-nowrap rounded-full border border-border bg-background px-5 py-2 text-sm font-medium text-ink"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
