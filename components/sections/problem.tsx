'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useScroll, useTransform } from 'framer-motion'
import { Reveal } from '@/components/motion-primitives'
import { PhoneMissed, Clock, Search } from 'lucide-react'

const stats = [
  {
    value: '78%',
    label: 'of customers hire the business that responds first',
    icon: Clock,
  },
  {
    value: '1 in 3',
    label: 'enquiries are lost simply because nobody followed up',
    icon: PhoneMissed,
  },
  {
    value: '88%',
    label: 'research a local business online before they ever call',
    icon: Search,
  },
]

export function Problem() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section id="problem" ref={ref} className="px-4 py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              The real problem
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              You&apos;re losing jobs you never even knew about.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              You&apos;re on the tools all day. The phone rings while your hands
              are full, an enquiry lands at 7pm, a quote never gets chased — and
              that customer quietly books someone else. It&apos;s not a sales
              problem. It&apos;s a <span className="text-ink">systems</span>{' '}
              problem.
            </p>
          </Reveal>

          <div className="mt-10 space-y-px overflow-hidden rounded-2xl border border-border">
            {stats.map((s, i) => (
              <Reveal key={s.value} delay={0.15 + i * 0.08}>
                <div className="flex items-center gap-5 bg-card px-5 py-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-ink">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <span className="text-2xl font-semibold tracking-tight text-ink">
                      {s.value}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {s.label}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="relative">
          <motion.div style={{ y: imgY }} className="relative">
            <div className="overflow-hidden rounded-3xl border border-border shadow-[0_40px_120px_-50px_rgb(0_0_0/0.4)]">
              <img
                src="/problem-tradesperson.png"
                alt="A busy tradesperson on a job site glancing at a missed call on their phone"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-5 -left-4 w-60 rounded-2xl border border-border bg-background/90 p-4 shadow-xl backdrop-blur sm:-left-8"
            >
              <p className="text-xs font-medium text-muted-foreground">
                Missed call · 7:42pm
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                &ldquo;Hi, are you free to quote a bathroom reno this week?&rdquo;
              </p>
              <p className="mt-2 text-xs text-destructive">
                No follow-up sent — lead lost
              </p>
            </motion.div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
