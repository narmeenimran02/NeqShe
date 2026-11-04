import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { bottleProducts, formatShopPrice } from "@/lib/shop-data"

const LABELS = ["Floral", "Personalised", "Abstract"]

export function ProductGrid() {
  return (
    <section id="shop" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Selected for you
            </p>
            <h2 className="font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              Featured favourites
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              A few customer favourites to get you started. Find your design, or personalise one just for you.
            </p>
          </div>
          <Link href="/shop" className="inline-flex items-center gap-2 pb-1 text-sm font-semibold text-primary transition-colors hover:text-primary/75">
            Explore all collections
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bottleProducts.map((product, index) => (
            <Link
              key={product.slug}
              href={`/shop/bottles/${product.slug}`}
              className="group overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg hover:shadow-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <article>
                <div className="relative aspect-[4/4.2] overflow-hidden bg-secondary/30">
                  <span className="absolute left-4 top-4 z-10 rounded-sm bg-background/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-foreground">
                    {LABELS[index] ?? "Featured"}
                  </span>
                  {product.imageSrc && (
                    <Image
                      src={product.imageSrc}
                      alt={product.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  {product.previewSrc && (
                    <Image
                      src={product.previewSrc}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-4 opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                  )}
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-medium text-foreground transition-colors group-hover:text-primary">
                      {product.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{product.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-foreground">
                    {formatShopPrice(product.price)}
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
