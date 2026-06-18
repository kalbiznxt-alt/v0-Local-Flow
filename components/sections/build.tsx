'use client'

import { motion } from 'framer-motion'
import { Reveal } from '@/components/motion-primitives'
import { Globe, MessageSquare, Inbox, Star } from 'lucide-react'

const features = [
  {
    tag: 'Conversion website',
    icon: Globe,
    title: 'A website built to win the click, not just look pretty.',
    body: 'Fast-loading, mobile-first, and engineered around one job: turning a visitor into an enquiry. Clear calls to action, trust signals, and a quote form that actually gets filled in.',
    points: ['Loads in under 2 seconds', 'Click-to-call & quote forms', 'Ranks for local searches'],
    image: '/build-website.png',
    alt: 'A modern landscaping business website with a clear get-a-quote call to action',
  },
  {
    tag: 'Automated follow-up',
    icon: MessageSquare,
    title: 'Every enquiry gets an instant, professional reply.',
    body: 'The moment someone reaches out, they get a text and email back — even if you&apos;re up a ladder. Automated reminders chase quotes and confirm bookings so nothing slips.',
    points: ['Instant SMS + email replies', 'Quote & booking reminders', 'Review requests after the job'],
    image: '/build-automation.png',
    alt: 'A smartphone showing an automated SMS follow-up conversation with a customer',
  },
  {
    tag: 'Lead inbox',
    icon: Inbox,
    title: 'One simple place to see every job coming in.',
    body: 'Calls, forms, and messages land in a single tidy inbox with names, numbers, and status tags. You always know who to call back and what&apos;s already booked.',
    points: ['All leads in one view', 'New / contacted / booked tags', 'Weekly performance snapshot'],
    image: '/build-leads.png',
    alt: 'A simple lead inbox dashboard showing incoming enquiries with status tags',
  },
  {
    tag: 'Reputation engine',
    icon: Star,
    title: 'More 5-star reviews, on autopilot.',
    body: 'We connect your Google Business Profile and automatically invite happy customers to leave a review — pushing you up the local map pack where the calls come from.',
    points: ['Automated review invites', 'Optimised Google profile', 'Higher local map ranking'],
    image: '/build-google.png',
    alt: 'A Google Business Profile showing five-star reviews and a call button',
  },
]

export function Build() {
  return (
    <section id="build" className="relative px-4 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              What we build
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Not just a website. A complete{' '}
              <span className="font-display italic text-brand">
                lead machine.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Four parts that work together to capture, respond to, and convert
              every opportunity — quietly running in the background while you
              get on with the work.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 space-y-24 lg:space-y-32">
          {features.map((f, i) => {
            const flip = i % 2 === 1
            return (
              <div
                key={f.tag}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal
                  y={28}
                  className={flip ? 'lg:order-2' : ''}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-ink">
                    <f.icon className="h-3.5 w-3.5 text-brand" />
                    {f.tag}
                  </div>
                  <h3
                    className="mt-5 text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                    dangerouslySetInnerHTML={{ __html: f.title }}
                  />
                  <p
                    className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: f.body }}
                  />
                  <ul className="mt-6 space-y-2.5">
                    {f.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-3 text-sm text-ink"
                      >
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-soft">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal
                  delay={0.1}
                  y={28}
                  className={flip ? 'lg:order-1' : ''}
                >
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_90px_-45px_rgb(0_0_0/0.35)]"
                  >
                    <img
                      src={f.image || '/placeholder.svg'}
                      alt={f.alt}
                      className="w-full"
                    />
                  </motion.div>
                </Reveal>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
