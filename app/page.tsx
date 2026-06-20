import { SiteHeader } from "@/components/proposal/site-header"
import { Hero } from "@/components/proposal/hero"
import { Deliverables } from "@/components/proposal/deliverables"
import { Schedule } from "@/components/proposal/schedule"
import { WhyFair } from "@/components/proposal/why-fair"
import { Investment } from "@/components/proposal/investment"
import { SiteFooter } from "@/components/proposal/site-footer"

export default function Page() {
  return (
    <main className="relative bg-background">
      <SiteHeader />
      <Hero />
      <Deliverables />
      <Schedule />
      <WhyFair />
      <Investment />
      <SiteFooter />
    </main>
  )
}
