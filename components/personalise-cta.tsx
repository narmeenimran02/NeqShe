import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PersonaliseCta() {
  return (
    <section id="personalise" className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <div className="paper-grain relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground sm:py-20 lg:py-24">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-primary-foreground/70">
          Make it yours
        </p>
        <h2 className="mx-auto max-w-3xl text-balance font-heading text-4xl font-medium leading-tight sm:text-6xl">
          Your idea, your art, your product
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-primary-foreground/80">
          Upload a design or start from a template. We&apos;ll send a proof
          before we press it — so it&apos;s exactly right.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            render={<Link href="#shop" />}
            size="lg"
            className="rounded-full bg-background px-8 text-foreground hover:bg-background/90"
          >
            Start designing
            <ArrowRight className="size-4" />
          </Button>
          <Button
            render={<Link href="#story" />}
            size="lg"
            variant="outline"
            className="rounded-full border-primary-foreground/30 bg-transparent px-8 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            Learn more
          </Button>
        </div>
      </div>
    </section>
  )
}
