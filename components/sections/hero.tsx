'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const easeOut = [0.22, 1, 0.36, 1] as const

const words = ['Turn', 'local', 'searches', 'into', 'booked', 'jobs.']

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, -90])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.04])

  return (
    <section
      ref={ref}
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-32 sm:pt-40 lg:pb-24"
    >
      {/* soft backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-soft/60 blur-3xl" />
        <div className="absolute inset-0 grid-lines opacity-[0.4] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-5xl text-center">
        <motion.a
          href="#why"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
        >
          <span className="flex h-1.5 w-1.5 rounded-full bg-brand" />
          Built for New Zealand trades &amp; local service businesses
        </motion.a>

        <h1 className="mx-auto mt-7 max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.5rem]">
          <span className="sr-only">Turn local searches into booked jobs.</span>
          <span aria-hidden className="inline-flex flex-wrap justify-center gap-x-3">
            {words.map((w, i) => (
              <span key={w} className="overflow-hidden py-1">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.15 + i * 0.07,
                    ease: easeOut,
                  }}
                >
                  {w === 'booked' || w === 'jobs.' ? (
                    <span className="font-display italic text-brand">{w}</span>
                  ) : (
                    w
                  )}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: easeOut }}
          className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          We build fast, conversion-focused websites and automated follow-up
          systems that capture every enquiry — so you stop losing work to the
          competitor who answered first.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62, ease: easeOut }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground shadow-[0_10px_30px_-10px_var(--brand)] transition-transform hover:-translate-y-0.5"
          >
            Get your free growth plan
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#build"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-card px-6 py-3.5 text-sm font-semibold text-ink shadow-sm transition-colors hover:border-ink/30 hover:bg-secondary"
          >
            See what we build
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-5 text-xs text-muted-foreground"
        >
          No lock-in contracts · Free plan, no obligation · Reply within 24 hours
        </motion.p>
      </div>

      {/* hero mockup with parallax */}
      <motion.div
        style={{ y, scale }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: easeOut }}
        className="relative mx-auto mt-14 max-w-5xl"
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_40px_120px_-40px_rgb(0_0_0/0.35)]">
          <img
            src="/hero-system.png"
            alt="A local business website, online booking form and lead notification working together as one system"
            className="w-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
