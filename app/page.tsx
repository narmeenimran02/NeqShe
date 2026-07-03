import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { ValueStrip } from "@/components/value-strip"
import { Process } from "@/components/process"
import { ProductGrid } from "@/components/product-grid"
import { Story } from "@/components/story"
import { PersonaliseCta } from "@/components/personalise-cta"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <ValueStrip />
        <Process />
        <ProductGrid />
        <Story />
        <PersonaliseCta />
      </main>
      <SiteFooter />
    </div>
  )
}
