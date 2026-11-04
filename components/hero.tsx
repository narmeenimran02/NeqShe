import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="home-hero" className="overflow-hidden bg-[#f7f5ee]">
      <div className="mx-auto grid min-h-[560px] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:min-h-[620px] lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-8 lg:py-20">
        <div className="relative z-10 max-w-xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <Sparkles aria-hidden="true" className="size-4" />
            Made personal, made to last
          </p>
          <h1 className="text-balance font-heading text-5xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Everyday pieces, with a little more you.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
            Discover thoughtful, personalised bottles, mugs and tumblers made to bring a little joy to everyday moments.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button render={<Link href="/shop" />} size="lg" className="rounded-md px-6">
              Shop the collections
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
            <Button render={<Link href="/#personalise" />} size="lg" variant="outline" className="rounded-md border-foreground/20 bg-transparent px-6">
              Make it your own
            </Button>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            Small-batch details. Made with care in the Neqshe studio.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[500px]">
          <div aria-hidden="true" className="absolute -inset-5 rounded-[2rem] bg-[#e8e4d7]" />
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-xl shadow-foreground/10">
            <video
              autoPlay
              muted
              loop
              playsInline
              aria-label="A personalised Neqshe product design"
              className="h-full w-full object-cover"
            >
              <source src="/skinny-on-disk-animation.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/65 to-transparent px-6 pb-6 pt-16 text-white">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/80">Thoughtfully personalised</p>
              <p className="mt-1 font-heading text-2xl">A favourite, made yours.</p>
            </div>
          </div>
          <span aria-hidden="true" className="absolute -bottom-5 -left-5 -z-0 size-20 rounded-full border border-primary/20" />
        </div>
      </div>
    </section>
  )
}
