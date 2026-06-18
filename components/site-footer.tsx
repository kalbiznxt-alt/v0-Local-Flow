import { Logo } from '@/components/logo'
import { Mail, Phone, MapPin } from 'lucide-react'

const cols = [
  {
    title: 'What we build',
    links: [
      { label: 'Conversion websites', href: '#build' },
      { label: 'Automated follow-up', href: '#build' },
      { label: 'Lead inbox', href: '#build' },
      { label: 'Reputation engine', href: '#build' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'The problem', href: '#problem' },
      { label: 'How it works', href: '#process' },
      { label: 'Why us', href: '#why' },
      { label: 'Get a free plan', href: '#contact' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-sand/60">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Websites and lead systems that turn local searches into booked
              jobs — built for New Zealand trades and service businesses.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm font-semibold text-ink">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-ink"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold text-ink">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand" />
                hello@localflow.co.nz
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brand" />
                0800 FLOW NZ
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-brand" />
                Aotearoa, New Zealand
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Local Flow Digital. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-muted-foreground">
            <a href="#" className="transition-colors hover:text-ink">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-ink">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
