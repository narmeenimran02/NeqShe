"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="home-hero" className="relative isolate min-h-[82vh] overflow-hidden bg-[#f8f5ee] lg:min-h-160">
      <div className="absolute right-4 top-[12%] z-[5] flex h-[56vw] max-h-[31rem] w-[46vw] max-w-[26rem] items-center justify-center overflow-hidden rounded-3xl bg-transparent shadow-lg sm:right-6 lg:right-[max(2rem,calc((100%-80rem)/2+2rem))]">
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-label="Skinny on disk animation"
          className="h-[88%] w-[86%] rounded-2xl object-cover"
        >
          <source src="/skinny-on-disk-animation.mp4" type="video/mp4" />
        </video>
      </div>
      <Image
        src="/website-banner-03.png"
        alt="Personalisation!"
        priority
        width={7500}
        height={3000}
        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 75vw, 1000px"
        className="absolute left-0 top-[42%] z-10 hidden h-auto w-[90vw] max-w-none -translate-y-1/2 object-contain sm:w-[75vw] sm:max-w-200 lg:max-w-none lg:w-250 xl:left-[max(0px,calc((100%-80rem)/2))] lg:block"
      />
      <div className="absolute bottom-44 left-6 z-10 w-[90vw] overflow-hidden rounded-2xl bg-[#f8f5ee] sm:bottom-48 sm:left-1/2 sm:w-[75vw] sm:max-w-200 sm:-translate-x-1/2 lg:hidden">
        <Image
          src="/website-banner-03.png"
          alt="Personalisation!"
          width={7500}
          height={3000}
          sizes="(max-width: 640px) 90vw, 75vw"
          className="relative h-auto w-full object-contain"
        />
      </div>
      <Link
        href="/"
        aria-label="NeqShe home"
        className="absolute left-4 top-6 z-30 sm:left-1/2 sm:top-8 sm:-translate-x-[90%] lg:left-8 lg:-translate-x-[18%] xl:left-[max(2rem,calc((100%-80rem)/2+2rem))]"
      >
        <Image
          src="/logo-01.png"
          alt="NeqShe"
          width={2550}
          height={1313}
          priority
          sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 288px"
          className="h-auto w-56 object-contain sm:w-64 lg:w-72"
        />
      </Link>
      <div className="relative z-20 mx-auto flex min-h-[82vh] max-w-7xl items-end px-4 pb-10 pt-28 sm:px-6 lg:min-h-160 lg:px-8 lg:pb-32 lg:pt-28">
        <div className="text-center lg:text-left">
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Button
              render={<Link href="/shop" />}
              size="lg"
              className="rounded-full px-8"
            >
              Start shopping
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
      </div>
    </section>
  )
}
