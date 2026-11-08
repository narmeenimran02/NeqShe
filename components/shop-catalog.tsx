"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronDown, Heart } from "lucide-react"
import { useMemo, useState } from "react"
import { useBasket, type FavoriteItem } from "@/components/basket-provider"
import {
  bottleProducts,
  formatShopPrice,
  getShopPrice,
  mugProducts,
  tumblerProducts,
} from "@/lib/shop-data"

const PRODUCTS = [
  ...bottleProducts.map((product) => ({
    ...product,
    category: "Bottles",
    href: `/shop/bottles/${product.slug}`,
  })),
  ...tumblerProducts.map((product) => ({
    ...product,
    category: "Tumblers",
    href: `/shop/tumblers/${product.slug}`,
  })),
  ...mugProducts.map((product) => ({
    ...product,
    category: "Mugs",
    href: `/shop/mugs/${product.slug}`,
  })),
]

const CATEGORIES = ["All products", "Tumblers", "Mugs", "Bottles"] as const
const PRODUCT_CATEGORIES = ["Tumblers", "Mugs", "Bottles"] as const
type Category = (typeof CATEGORIES)[number]
type SortOrder = "featured" | "price-low" | "price-high"

export function ShopCatalog() {
  const [category, setCategory] = useState<Category>("All products")
  const [sortOrder, setSortOrder] = useState<SortOrder>("featured")
  const { isFavorite, toggleFavorite } = useBasket()

  const groupedProducts = useMemo(() => {
    const filteredProducts =
      category === "All products"
        ? [...PRODUCTS]
        : PRODUCTS.filter((product) => product.category === category)

    let sortedProducts = filteredProducts
    if (sortOrder === "price-low") {
      sortedProducts = filteredProducts.sort(
        (a, b) => getShopPrice(a.price) - getShopPrice(b.price),
      )
    } else if (sortOrder === "price-high") {
      sortedProducts = filteredProducts.sort(
        (a, b) => getShopPrice(b.price) - getShopPrice(a.price),
      )
    }

    return PRODUCT_CATEGORIES.map((productCategory) => ({
      category: productCategory,
      products: sortedProducts.filter(
        (product) => product.category === productCategory,
      ),
    })).filter((group) => group.products.length > 0)
  }, [category, sortOrder])

  const visibleProductCount = groupedProducts.reduce(
    (count, group) => count + group.products.length,
    0,
  )

  return (
    <main className="mx-auto min-h-[60vh] max-w-screen-2xl px-4 py-10 sm:px-5 lg:px-6 lg:py-16">
      <div className="mb-10 rounded-2xl border border-border bg-secondary/30 px-5 py-8 text-center sm:py-10">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
          The shop
        </p>
        <h1 className="font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">
          All products
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Browse personalised mugs, tumblers, and bottles, then choose a design
          to see its details.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
        <aside className="h-fit rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-32">
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Products
          </h2>
          <div className="mt-4 space-y-5" aria-label="Browse products by type">
            <button
              type="button"
              onClick={() => setCategory("All products")}
              aria-pressed={category === "All products"}
              className={`text-sm font-semibold transition-colors ${
                category === "All products"
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
            >
              All products
            </button>
            {PRODUCT_CATEGORIES.map((productCategory) => {
              const categoryProducts = PRODUCTS.filter(
                (product) => product.category === productCategory,
              )

              return (
                <section key={productCategory}>
                  <button
                    type="button"
                    onClick={() => setCategory(productCategory)}
                    aria-pressed={category === productCategory}
                    className={`text-base font-bold transition-colors ${
                      category === productCategory
                        ? "text-primary"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    {productCategory}
                  </button>
                  <ul className="mt-2 space-y-2 border-l border-border pl-3">
                    {categoryProducts.map((product) => (
                      <li key={product.href}>
                        <Link
                          href={product.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-primary"
                        >
                          {product.catalogLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </aside>

        <section aria-label="Product listings">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              Showing {visibleProductCount}{" "}
              {visibleProductCount === 1 ? "product" : "products"}
            </p>

            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              Sort by
              <span className="relative">
                <select
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value as SortOrder)}
                  className="appearance-none rounded-lg border border-border bg-card py-2 pl-3 pr-8 text-sm text-foreground"
                  aria-label="Sort products"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2"
                />
              </span>
            </label>
          </div>

          <div className="space-y-12">
            {groupedProducts.map((group) => (
              <section key={group.category} aria-labelledby={`category-${group.category}`}>
                <h2
                  id={`category-${group.category}`}
                  className="mb-5 border-b border-border pb-3 font-heading text-3xl font-bold text-foreground"
                >
                  {group.category}
                </h2>

                <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                  {group.products.map((product) => {
                    const favorite: FavoriteItem = {
                      slug: product.slug,
                      href: product.href,
                      title: product.title,
                      subtitle: product.subtitle,
                      theme: product.theme,
                      imageSrc: product.imageSrc,
                      price: getShopPrice(product.price),
                      quantity: 1,
                    }

                    return (
                      <article
                        key={product.href}
                        className="group relative overflow-hidden rounded-2xl border border-border bg-card text-left transition-shadow hover:shadow-md"
                      >
                        <Link href={product.href} className="block">
                          <div className="relative aspect-square overflow-hidden bg-secondary/30">
                            <span className="absolute left-3 top-3 z-10 rounded-full bg-primary px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary-foreground">
                              {product.category}
                            </span>
                            <Image
                              src={product.imageSrc || "/placeholder.jpg"}
                              alt={product.title}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                              className={`${
                                product.category === "Bottles"
                                  ? "object-contain p-4"
                                  : "object-cover"
                              } transition-opacity duration-300 group-hover:opacity-0`}
                            />
                            {product.previewSrc ? (
                              <Image
                                src={product.previewSrc}
                                alt=""
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                className={`${
                                  product.category === "Bottles"
                                    ? "object-contain p-4"
                                    : "object-cover"
                                } opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                              />
                            ) : null}
                          </div>

                          <div className="p-4">
                            <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                              {product.theme}
                            </p>
                            <h3 className="font-heading text-lg font-medium text-foreground">
                              {product.catalogLabel}
                            </h3>
                            {product.subtitle ? (
                              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                {product.subtitle}
                              </p>
                            ) : null}
                            <p className="mt-3 text-sm font-medium text-primary">
                              {formatShopPrice(product.price)}
                            </p>
                          </div>
                        </Link>

                        <button
                          type="button"
                          onClick={() => toggleFavorite(favorite)}
                          className={`absolute right-3 top-3 z-10 flex size-8 items-center justify-center rounded-full bg-background/90 transition-colors ${
                            isFavorite(product.slug)
                              ? "text-primary"
                              : "text-foreground hover:text-primary"
                          }`}
                          aria-label={
                            isFavorite(product.slug)
                              ? `Remove ${product.title} from favourites`
                              : `Add ${product.title} to favourites`
                          }
                        >
                          <Heart
                            aria-hidden="true"
                            className={`size-4 ${isFavorite(product.slug) ? "fill-current" : ""}`}
                          />
                        </button>
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
