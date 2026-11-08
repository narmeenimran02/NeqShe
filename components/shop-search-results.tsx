import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import {
  bottleProducts,
  formatShopPrice,
  mugProducts,
  tumblerProducts,
} from "@/lib/shop-data"

const PRODUCTS = [
  ...bottleProducts.map((product) => ({
    ...product,
    href: `/shop/bottles/${product.slug}`,
  })),
  ...tumblerProducts.map((product) => ({
    ...product,
    href: `/shop/tumblers/${product.slug}`,
  })),
  ...mugProducts.map((product) => ({
    ...product,
    href: `/shop/mugs/${product.slug}`,
  })),
]

export function ShopSearchResults({ query }: { query: string }) {
  const searchTerm = query.trim().toLocaleLowerCase()
  const results = PRODUCTS.filter((product) =>
    [product.title, product.subtitle, product.theme]
      .filter(Boolean)
      .some((value) => value?.toLocaleLowerCase().includes(searchTerm)),
  )

  return (
    <main className="mx-auto min-h-[60vh] max-w-screen-2xl px-4 py-12 sm:px-5 lg:px-6 lg:py-16">
      <Link href="/shop" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
        <ArrowLeft aria-hidden="true" className="size-4" />
        All collections
      </Link>
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Search the shop</p>
        <h1 className="font-heading text-4xl font-medium text-foreground sm:text-5xl">
          Results for &ldquo;{query}&rdquo;
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {results.length} {results.length === 1 ? "design" : "designs"} found
        </p>
      </div>

      {results.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((product) => (
            <Link
              key={product.href}
              href={product.href}
              className="group overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <article>
                <div className="relative aspect-[4/4.2] overflow-hidden bg-secondary/30">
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
                    <h2 className="font-medium text-foreground group-hover:text-primary">{product.title}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{product.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold">{formatShopPrice(product.price)}</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-border bg-card px-6 py-12 text-center">
          <p className="text-foreground">No products matched your search.</p>
          <p className="mt-2 text-sm text-muted-foreground">Try a product type such as bottle, mug or tumbler.</p>
          <Link href="/shop" className="mt-5 inline-block text-sm font-semibold text-primary hover:underline">
            Browse all collections
          </Link>
        </div>
      )}
    </main>
  )
}
