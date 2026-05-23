import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { ProblemSolution } from "@/components/landing/problem-solution"
import { Benefits } from "@/components/landing/benefits"
import { MarketplacePreview } from "@/components/landing/marketplace-preview"
import { Financing } from "@/components/landing/financing"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ProblemSolution />
      <Benefits />
      <MarketplacePreview />
      <Financing />
      <CTA />
      <Footer />
    </main>
  )
}
