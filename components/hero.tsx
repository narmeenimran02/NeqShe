"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="paper-grain relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-0.001 px-4 pb-8 pt-6 sm:px-6 lg:grid-cols-2 lg:gap-0.001 lg:px-8 lg:pb-16 lg:pt-10">
        {/* LEFT: all the text */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          {/* eyebrow */}
          <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
            <span className="h-px w-8 bg-accent" />
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">
              sublimation studio
            </p>
          </div>

          <h1 className="select-none font-heading font-medium leading-[0.95] text-foreground">
            <span className="block text-[clamp(2.5rem,5.5vw,4.75rem)] tracking-[0.02em]">
              PERSONALISED
            </span>
            <span className="mt-2 block text-[clamp(1.25rem,3vw,2.25rem)] italic text-muted-foreground">
              products, made yours.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            Pressed to perfection, printed to last. Neqshe blends modern sublimation
            with a homemade touch, so every piece feels personal.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Button
              render={<Link href="#personalise" />}
              size="lg"
              className="rounded-full px-8"
            >
              Design your bottle
              <ArrowRight className="size-4" />
            </Button>
            <Button
              render={<Link href="#shop" />}
              size="lg"
              variant="outline"
              className="rounded-full border-foreground/20 px-8"
            >
              Browse designs
            </Button>
          </div>

          <p className="mt-6 text-xs tracking-wide text-muted-foreground/80">
            Custom bottle designs, made to feel personal.
          </p>
        </div>

        {/* RIGHT: the image */}
        <div className="order-1 lg:order-2">
          <div className="mx-auto h-[clamp(22rem,756vw,40rem)] w-full max-w-4xl">
            <Image
              src="/NeqShe/shadow.png"
              alt="Neqshe products"
              width={500000000000000}
              height={500000000000000}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
