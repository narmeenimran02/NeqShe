import { Hero } from "@/components/hero"
import { WelcomeSection } from "@/components/welcome-section"
import { Process } from "@/components/process"
import { ProductGrid } from "@/components/product-grid"
import { PersonaliseCta } from "@/components/personalise-cta"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <div id="top" className="min-h-dvh bg-background">
      <main>
        <Hero />
        <ProductGrid />
        <WelcomeSection />
        <Process />
        <PersonaliseCta />
      </main>
      <SiteFooter />
    </div>
  )
}
