import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="home-hero" className="bg-[#f7f5ee]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative w-full overflow-hidden">
          <Image
            src="/homepage-banner.jpg"
            alt="Customised tumblers with your name and favorite design"
            width={1772}
            height={584}
            priority
            sizes="(max-width: 1280px) calc(100vw - 2rem), 1280px"
            className="h-auto w-full"
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-6 sm:py-7">
        <Button
          render={<Link href="/shop" />}
          size="lg"
          className="rounded-full px-8"
        >
          Shop the collections
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
        <Button
          render={<Link href="/#personalise" />}
          size="lg"
          variant="outline"
          className="rounded-full border-foreground/20 bg-transparent px-8"
        >
          Make it your own
        </Button>
      </div>
    </section>
  )
}
