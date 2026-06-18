'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

export function FinalCta() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="contact" className="px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-ink/10 px-6 py-14 sm:px-12 lg:px-16 lg:py-20"
        >
          <div className="absolute inset-0 -z-10">
            <img
              src="/cta-bg.png"
              alt=""
              aria-hidden
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/82" />
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="text-background">
              <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                Let&apos;s find the jobs you&apos;re{' '}
                <span className="font-display italic text-brand-soft">
                  leaving on the table.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-pretty leading-relaxed text-background/85">
                Get a free, no-obligation growth plan. We&apos;ll show you
                exactly where enquiries are slipping away and what it&apos;d
                take to capture them. Reply within 24 hours.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  'Free website & Google profile review',
                  'A clear plan, not a sales pitch',
                  'No lock-in contracts, ever',
                ].map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-3 text-sm font-medium text-background"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-brand-foreground">
                      <Check className="h-3 w-3" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-background p-6 shadow-2xl sm:p-7">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft">
                    <Check className="h-6 w-6 text-brand" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-ink">
                    Thanks — we&apos;re on it.
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    We&apos;ll review your details and send your free growth
                    plan within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSubmitted(true)
                  }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-semibold text-ink">
                    Get your free growth plan
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Your name" name="name" placeholder="Jordan" />
                    <Field
                      label="Business name"
                      name="business"
                      placeholder="Jordan Plumbing"
                    />
                  </div>
                  <Field
                    label="Email or mobile"
                    name="contact"
                    placeholder="you@email.co.nz"
                  />
                  <div>
                    <label
                      htmlFor="trade"
                      className="mb-1.5 block text-xs font-medium text-ink"
                    >
                      What do you do?
                    </label>
                    <select
                      id="trade"
                      name="trade"
                      className="w-full rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
                    >
                      <option>Plumbing</option>
                      <option>Electrical</option>
                      <option>Building / Carpentry</option>
                      <option>Landscaping</option>
                      <option>Hospitality</option>
                      <option>Other trade / service</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground transition-transform hover:-translate-y-0.5"
                  >
                    Send me my free plan
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    No spam. No obligation. Just a clear plan.
                  </p>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  placeholder,
}: {
  label: string
  name: string
  placeholder: string
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-xs font-medium text-ink"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
    </div>
  )
}
