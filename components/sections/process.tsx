'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Reveal } from '@/components/motion-primitives'

const steps = [
  {
    n: '01',
    title: 'Free growth plan',
    body: 'We look at your website, Google profile and where your leads come from today, then map exactly where jobs are leaking out — no cost, no obligation.',
  },
  {
    n: '02',
    title: 'We build your system',
    body: 'Website, follow-up automations, lead inbox and reviews — designed, written and connected for you. You stay on the tools; we handle the tech.',
  },
  {
    n: '03',
    title: 'Go live & capture',
    body: 'Your new site goes live and every enquiry starts getting an instant reply. You see the leads land in one tidy inbox from day one.',
  },
  {
    n: '04',
    title: 'Refine & grow',
    body: 'We watch what converts and keep tuning the system month to month, so more of your traffic quietly turns into booked, paying work.',
  },
]

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.6', 'end 0.7'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="process" className="bg-sand/60 px-4 py-24 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              How it works
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Up and running in four simple steps.
            </h2>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-16 pl-2">
          {/* track */}
          <div className="absolute bottom-2 left-[27px] top-2 w-px bg-border sm:left-[31px]" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute bottom-2 left-[27px] top-2 w-px origin-top bg-brand sm:left-[31px]"
          />

          <div className="space-y-10">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.05} y={20}>
                <div className="flex gap-6 sm:gap-8">
                  <div className="relative z-10">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: i * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background font-mono text-sm font-semibold text-brand shadow-sm sm:h-16 sm:w-16"
                    >
                      {s.n}
                    </motion.div>
                  </div>
                  <div className="flex-1 pb-2 pt-2.5">
                    <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {s.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
