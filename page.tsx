import { CtaFooter } from '@/components/cta-footer'
import { DashboardMockup } from '@/components/dashboard-mockup'
import { FailureTaxonomy } from '@/components/failure-taxonomy'
import { GridBackdrop } from '@/components/grid-backdrop'
import { Hero } from '@/components/hero'
import { Pipeline } from '@/components/pipeline'
import { ProblemSection } from '@/components/problem-section'
import { SiteNav } from '@/components/site-nav'
import { SocialProof } from '@/components/social-proof'

export default function Page() {
  return (
    <div className="relative min-h-screen">
      <GridBackdrop />
      <SiteNav />
      <main>
        <Hero />
        <ProblemSection />
        <Pipeline />
        <DashboardMockup />
        <FailureTaxonomy />
        <SocialProof />
        <CtaFooter />
      </main>
    </div>
  )
}
