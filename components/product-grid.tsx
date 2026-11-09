"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useRef } from "react"
import { bottleProducts, formatShopPrice, mugProducts, tumblerProducts } from "@/lib/shop-data"

type TrendingProduct = {
  slug: string
  title: string
  imageSrc?: string
  href?: string
  price?: number | string
}

const remainingProducts: TrendingProduct[] = [
  {
    slug: "be-your-own-hero-tumbler",
    title: "Be Your Own Hero Tumbler",
    imageSrc: "/products/trending/be-your-own-hero-tumbler.jpg",
    href: "/shop/tumblers/be-your-own-hero-tumbler",
    price: 28,
  },
  {
    slug: "take-time-for-yourself-tumbler",
    title: "Take Time for Yourself Tumbler",
    imageSrc: "/products/trending/take-time-for-yourself-tumbler.jpg",
    href: "/shop/tumblers/take-time-for-yourself-tumbler",
    price: 28,
  },
  {
    ...mugProducts[0],
    title: "Coffee Makes Everything Better Mug",
    imageSrc: "/products/trending/coffee-mug.jpg",
    href: "/shop/mugs/coffee-makes-everything-better-mug",
    price: 28,
  },
]

const firstRowProducts: TrendingProduct[] = [
  {
    ...tumblerProducts[0],
    title: "Be You Tiful Tumbler",
    imageSrc: "/products/trending/be-you-tumbler.jpg",
    href: "/shop/tumblers/be-you-tiful-tumbler",
  },
  {
    slug: "run-your-race-bottle",
    title: "Run Your Race Bottle",
    imageSrc: "/products/trending/run-your-race-bottle.jpg",
    href: "/shop/bottles/run-your-race-bottle",
  },
  {
    ...bottleProducts[1],
    title: "Personalised Name Bottle",
    imageSrc: "/products/trending/personalised-bottle.jpg",
    href: "/shop/bottles/personalised-bottle",
  },
]

const secondRowProducts: TrendingProduct[] = [
  {
    slug: "strong-enough-bottle",
    title: "Strong Enough Bottle",
    imageSrc: "/products/trending/strong-enough-bottle.jpg",
    href: "/shop/bottles/strong-enough-bottle",
  },
  {
    slug: "personalised-initial-tumbler",
    title: "Personalised Initial Tumbler",
    imageSrc: "/products/trending/personalised-initial-tumbler.jpg",
    href: "/shop/tumblers/personalised-initial-tumbler",
  },
  {
    slug: "personalised-kids-bottle",
    title: "Personalised Kids Bottle",
    imageSrc: "/products/trending/personalised-kids-bottle.jpg",
    href: "/shop/bottles/personalised-kids-bottle",
  },
]

const trendingProducts: TrendingProduct[] = [
  firstRowProducts[0],
  secondRowProducts[1],
  secondRowProducts[0],
  secondRowProducts[2],
  firstRowProducts[1],
  firstRowProducts[2],
  ...remainingProducts,
]

const designOptions = [
  { title: "Life Is a Beautiful Ride", imageSrc: "/designs/adam-scooter-tumbler.jpg" },
  { title: "Dinosaur Adventure", imageSrc: "/designs/ali-dinosaur-design.jpg" },
  { title: "Animal Adventure", imageSrc: "/designs/hussain-animal-adventure.jpg" },
  { title: "You Are Amazing", imageSrc: "/designs/khirred-you-are-amazing.jpg" },
  { title: "Autumn Name Design", imageSrc: "/designs/maham-autumn-name.jpg" },
  { title: "Floral Name Design", imageSrc: "/designs/sarah-floral-name.jpg" },
  { title: "Create Your Own Opportunity", imageSrc: "/designs/create-your-own-opportunity.jpg" },
  { title: "Same Me, Bigger Goals", imageSrc: "/designs/khirred-same-me-bigger-goals.jpg" },
  { title: "Positive Mind, Good Vibes", imageSrc: "/designs/sarah-positive-mind.jpg" },
  { title: "Be You Tiful", imageSrc: "/designs/atiya-be-you-tiful.jpg" },
  { title: "Stronger Than Yesterday", imageSrc: "/designs/stronger-than-yesterday.jpg" },
  { title: "New Design", imageSrc: null },
]

const carouselDesigns = designOptions.map((design, index) => ({
  ...design,
  slug: `design-${index}`,
}))

export function ProductGrid() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const scrollTimerRef = useRef<number | null>(null)

  function scrollByDesign(direction: -1 | 1) {
    const carousel = carouselRef.current
    const firstCard = carousel?.querySelector<HTMLElement>('[data-design-card][data-set="1"]')
    if (!carousel || !firstCard) return

    const track = firstCard.parentElement
    const gap = track ? Number.parseFloat(window.getComputedStyle(track).columnGap) : 0
    carousel.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: "smooth",
    })
  }

  useEffect(() => {
    const carousel = carouselRef.current
    const firstCopyStart = carousel?.querySelector<HTMLElement>('[data-set-start="0"]')
    const middleCopyStart = carousel?.querySelector<HTMLElement>('[data-set-start="1"]')
    if (!carousel || !firstCopyStart || !middleCopyStart) return

    carousel.scrollLeft = middleCopyStart.offsetLeft - firstCopyStart.offsetLeft

    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current)
      }
    }
  }, [])

  function updateScrollButtons() {
    const carousel = carouselRef.current
    if (!carousel) return

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current)
    }

    scrollTimerRef.current = window.setTimeout(() => {
      const firstCopyStart = carousel.querySelector<HTMLElement>('[data-set-start="0"]')
      const middleCopyStart = carousel.querySelector<HTMLElement>('[data-set-start="1"]')
      if (!firstCopyStart || !middleCopyStart) return

      const copyWidth = middleCopyStart.offsetLeft - firstCopyStart.offsetLeft
      if (carousel.scrollLeft < copyWidth || carousel.scrollLeft >= copyWidth * 2) {
        carousel.style.scrollBehavior = "auto"
        carousel.scrollLeft += carousel.scrollLeft < copyWidth ? copyWidth : -copyWidth
        carousel.style.scrollBehavior = ""
      }
    }, 120)
  }

  return (
    <>
      <section id="designs" className="border-t border-border/60 bg-secondary/20">
        <div className="w-full px-2 pt-8 pb-12 sm:px-3 sm:pt-8 sm:pb-14 lg:px-4 lg:pt-10 lg:pb-16">
          <h2 className="mb-6 text-center font-sans text-xl font-thin uppercase leading-tight tracking-[0.16em] text-foreground sm:mb-8 sm:text-2xl">
            Designs to pick from
          </h2>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              aria-label="Show previous designs"
              aria-controls="designs-carousel"
              onClick={() => scrollByDesign(-1)}
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-accent sm:size-10"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>

            <div
              id="designs-carousel"
              ref={carouselRef}
              onScroll={updateScrollButtons}
              className="trending-carousel-viewport min-w-0 flex-1"
              aria-label="Designs to pick from"
            >
              <div className="trending-carousel-track">
                {[0, 1, 2].flatMap((set) =>
                  carouselDesigns.map((design, index) => (
                    <Link
                      key={`${set}-${design.slug}`}
                      href="#designs"
                      data-design-card
                      data-set={set}
                      data-set-start={index === 0 ? set : undefined}
                      aria-hidden={set !== 1}
                      tabIndex={set === 1 ? undefined : -1}
                      className="trending-carousel-card group text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <article>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-card">
                          {design.imageSrc ? (
                            <Image
                              src={design.imageSrc}
                              alt={design.title}
                              fill
                              sizes="(max-width: 480px) 50vw, (max-width: 767px) 33vw, (max-width: 1023px) 25vw, 20vw"
                              className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                          ) : (
                            <div
                              role="img"
                              aria-label="New design image coming soon"
                              className="absolute inset-0 bg-black"
                            />
                          )}
                        </div>
                        <div className="px-1 pt-2 sm:px-2 sm:pt-3">
                          <h3 className="font-sans text-sm font-thin leading-snug tracking-[0.08em] text-foreground underline-offset-4 group-hover:underline sm:text-base">
                            {design.title}
                          </h3>
                        </div>
                      </article>
                    </Link>
                  )),
                )}
              </div>
            </div>

            <button
              type="button"
              aria-label="Show next designs"
              aria-controls="designs-carousel"
              onClick={() => scrollByDesign(1)}
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-accent sm:size-10"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </section>

      <section id="shop" className="border-t border-border/60">
        <div className="w-full px-2 py-10 sm:px-3 sm:py-12 lg:px-4 lg:py-14">
          <h2 className="mb-6 text-center font-sans text-xl font-thin uppercase leading-tight tracking-[0.16em] text-foreground sm:mb-8 sm:text-2xl">
            Trending Products
          </h2>

          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
            {trendingProducts.map((product) => {
              const card = (
                <article>
                  <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-card">
                    {product.imageSrc ? (
                      <Image
                        src={product.imageSrc}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center font-sans text-lg font-light text-muted-foreground/70">
                        Image coming soon
                      </span>
                    )}
                  </div>
                  <div className="px-2 pt-3">
                    <h3 className="font-sans text-sm font-thin leading-snug tracking-[0.08em] text-foreground underline-offset-4 group-hover:underline sm:text-base">
                      {product.title}
                    </h3>
                    {product.price !== undefined ? (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatShopPrice(product.price)}
                      </p>
                    ) : null}
                  </div>
                </article>
              )

              return product.href ? (
                <Link
                  key={product.slug}
                  href={product.href}
                  className="group text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {card}
                </Link>
              ) : (
                <div key={product.slug} className="group text-center">
                  {card}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
