import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Hero } from '@/components/sections/hero'
import { TrustStrip } from '@/components/sections/trust-strip'
import { Problem } from '@/components/sections/problem'
import { Build } from '@/components/sections/build'
import { BeforeAfter } from '@/components/sections/before-after'
import { Process } from '@/components/sections/process'
import { FlowDiagram } from '@/components/sections/flow-diagram'
import { Founder } from '@/components/sections/founder'
import { FinalCta } from '@/components/sections/final-cta'

export default function Page() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <TrustStrip />
        <Problem />
        <Build />
        <BeforeAfter />
        <Process />
        <FlowDiagram />
        <Founder />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  )
}
