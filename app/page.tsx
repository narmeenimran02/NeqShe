import { Hero } from "@/components/hero"
import { ValueStrip } from "@/components/value-strip"
import { WelcomeSection } from "@/components/welcome-section"
import { Process } from "@/components/process"
import { ProductGrid } from "@/components/product-grid"
import { Story } from "@/components/story"
import { PersonaliseCta } from "@/components/personalise-cta"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-background">
      <main>
        <Hero />
        <ValueStrip />
        <WelcomeSection />
        <Process />
        <ProductGrid />
        <Story />
        <PersonaliseCta />
      </main>
      <SiteFooter />
    </div>
  )
}
