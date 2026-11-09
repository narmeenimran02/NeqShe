import Image from "next/image"
import Link from "next/link"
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
  ...firstRowProducts,
  ...secondRowProducts,
  ...remainingProducts,
]

export function ProductGrid() {
  return (
    <section id="shop" className="border-t border-border/60 bg-secondary/20">
      <div className="mx-auto max-w-screen-2xl px-4 pt-8 pb-14 sm:px-5 sm:pt-8 sm:pb-16 lg:px-6 lg:pt-8 lg:pb-20">
        <h2 className="mb-8 text-center font-heading text-4xl font-medium leading-tight text-foreground sm:mb-10 sm:text-5xl">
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
                    <span className="absolute inset-0 flex items-center justify-center font-heading text-lg text-muted-foreground/70">
                      Image coming soon
                    </span>
                  )}
                </div>
                <div className="px-2 pt-3">
                  <h3 className="font-heading text-xl font-medium leading-snug text-foreground underline-offset-4 group-hover:underline sm:text-2xl">
                    {product.imageSrc ? product.title : "New product"}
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
  )
}
