"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const BANNERS = [
  {
    src: "/website-banner-04.jpg",
    alt: "Coffee-inspired custom mugs and tumblers for the perfect gift",
  },
  {
    src: "/tumbler-banner.jpg",
    alt: "Customised tumblers with your favourite design",
  },
  {
    src: "/mug-banner.jpg",
    alt: "Personalised mugs for more than just sipping",
  },
]

export function Hero() {
  const [activeBanner, setActiveBanner] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveBanner((current) => (current + 1) % BANNERS.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  function showPreviousBanner() {
    setActiveBanner((current) => (current - 1 + BANNERS.length) % BANNERS.length)
  }

  function showNextBanner() {
    setActiveBanner((current) => (current + 1) % BANNERS.length)
  }

  return (
    <section id="home-hero" className="bg-[#f7f5ee]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="relative aspect-[1772/584] w-full overflow-hidden"
          aria-roledescription="carousel"
          aria-label="Featured collections"
        >
          {BANNERS.map((item, index) => (
            <Image
              key={item.src}
              src={item.src}
              alt={activeBanner === index ? item.alt : ""}
              fill
              priority={index === 0}
              sizes="(max-width: 1280px) calc(100vw - 2rem), 1280px"
              aria-hidden={activeBanner !== index}
              className={`object-cover transition-opacity duration-1000 ease-in-out ${
                activeBanner === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <button
            type="button"
            onClick={showPreviousBanner}
            aria-label="Show previous banner"
            className="absolute left-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-background/85 text-foreground shadow-md transition-colors hover:bg-background sm:left-4 sm:size-11"
          >
            <ChevronLeft aria-hidden="true" className="size-5 sm:size-6" />
          </button>
          <button
            type="button"
            onClick={showNextBanner}
            aria-label="Show next banner"
            className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-background/85 text-foreground shadow-md transition-colors hover:bg-background sm:right-4 sm:size-11"
          >
            <ChevronRight aria-hidden="true" className="size-5 sm:size-6" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 sm:bottom-4">
            {BANNERS.map((item, index) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveBanner(index)}
                aria-label={`Show banner ${index + 1}`}
                aria-current={activeBanner === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  activeBanner === index
                    ? "w-6 bg-primary"
                    : "w-2 bg-foreground/35 hover:bg-foreground/60"
                }`}
              />
            ))}
          </div>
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
