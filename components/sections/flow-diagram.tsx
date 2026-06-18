'use client'

import { motion } from 'framer-motion'
import { Reveal } from '@/components/motion-primitives'
import { Search, Globe, Zap, Inbox, CalendarCheck } from 'lucide-react'

const nodes = [
  {
    icon: Search,
    label: 'Customer searches',
    sub: 'Google, maps, referral',
  },
  {
    icon: Globe,
    label: 'Lands on your site',
    sub: 'Fast, mobile, persuasive',
  },
  {
    icon: Zap,
    label: 'Instant auto-reply',
    sub: 'SMS + email in seconds',
  },
  {
    icon: Inbox,
    label: 'Lands in your inbox',
    sub: 'Tagged & tracked',
  },
  {
    icon: CalendarCheck,
    label: 'Booked job',
    sub: 'Followed up till won',
  },
]

export function FlowDiagram() {
  return (
    <section className="px-4 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              The system
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              One smooth flow, from search to booked.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              Every piece hands off to the next automatically — no dropped
              balls, no forgotten quotes, no manual chasing.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* connecting line behind nodes (desktop) */}
          <div className="absolute left-0 right-0 top-[34px] hidden lg:block">
            <div className="mx-auto h-px w-[82%] bg-border" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
              className="mx-auto h-px w-[82%] origin-left -translate-y-px bg-gradient-to-r from-brand via-brand to-brand/30"
            />
          </div>

          <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
            {nodes.map((node, i) => (
              <motion.div
                key={node.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative">
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 rounded-2xl bg-brand/20"
                    animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: 'easeOut',
                    }}
                  />
                  <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-border bg-background shadow-sm">
                    <node.icon className="h-6 w-6 text-brand" />
                  </div>
                </div>
                <h3 className="mt-4 text-sm font-semibold text-ink">
                  {node.label}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {node.sub}
                </p>

                {/* mobile connector */}
                {i < nodes.length - 1 && (
                  <span className="my-3 h-6 w-px bg-border sm:hidden" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
