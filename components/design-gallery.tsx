"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronDown, Heart } from "lucide-react"
import { useMemo, useState } from "react"
import { useBasket, type FavoriteItem } from "@/components/basket-provider"
import { SiteFooter } from "@/components/site-footer"
import { formatShopPrice, getShopPrice } from "@/lib/shop-data"

type GalleryItem = {
  slug: string
  title: string
  subtitle?: string
  imageSrc?: string
  previewSrc?: string
  theme: string
  price?: number | string
}

type DesignGalleryProps = {
  eyebrow?: string
  title: string
  description: string
  backHref: string
  items: GalleryItem[]
  productBasePath: string
  showIntro?: boolean
}

export function DesignGallery({
  eyebrow = "Shop",
  title,
  description,
  backHref,
  items,
  productBasePath,
  showIntro = true,
}: DesignGalleryProps) {
  const [sortOrder, setSortOrder] = useState<"featured" | "price-low" | "price-high">("featured")

  const { basketCount, isFavorite, toggleFavorite } = useBasket()

  const visibleItems = useMemo(() => {
    const sortedItems = [...items]
    if (sortOrder === "price-low") return sortedItems.sort((a, b) => getShopPrice(a.price) - getShopPrice(b.price))
    if (sortOrder === "price-high") return sortedItems.sort((a, b) => getShopPrice(b.price) - getShopPrice(a.price))
    return sortedItems
  }, [items, sortOrder])

  return (
    <div className="min-h-dvh bg-background">
      <main className="mx-auto max-w-screen-2xl px-4 py-10 sm:px-5 lg:px-6 lg:py-16">
        <nav className="mb-10 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <Link href={backHref} className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{title}</span>
        </nav>

        {showIntro ? (
          <div className="mb-10 rounded-2xl border border-border bg-secondary/30 px-5 py-8 text-center sm:py-10">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">{eyebrow}</p>
            <h1 className="font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">{title}</h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{description}</p>
          </div>
        ) : null}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link href={backHref} className="text-sm font-medium text-primary hover:underline">
            ← Back to all collections
          </Link>
          <Link
            href="/basket"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Basket ({basketCount})
          </Link>
        </div>

        <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <p className="text-sm text-muted-foreground">Showing 1-{visibleItems.length} of {items.length} designs</p>
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                Sort by
                <span className="relative">
                  <select
                    value={sortOrder}
                    onChange={(event) => setSortOrder(event.target.value as typeof sortOrder)}
                    className="appearance-none rounded-lg border border-border bg-card py-2 pl-3 pr-8 text-sm text-foreground"
                    aria-label="Sort products"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: low to high</option>
                    <option value="price-high">Price: high to low</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2" />
                </span>
              </label>
            </div>

            <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
              {visibleItems.map((item) => (
                <article
                  key={item.slug}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card text-left transition-shadow hover:shadow-md"
                >
                  <Link href={`${productBasePath}/${item.slug}`} className="block">
                  <div className="relative aspect-square overflow-hidden bg-secondary/30">
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-primary px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary-foreground">
                      Personalised
                    </span>
                    <Image
                      src={item.imageSrc || "/placeholder.jpg"}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className={`${item.imageSrc === "/products/pink.png" ? "object-contain p-1" : item.theme === "Bottles" ? "object-contain p-4" : "object-cover"} transition-opacity duration-300 group-hover:opacity-0`}
                    />
                    {item.previewSrc ? (
                      <Image
                        src={item.previewSrc}
                        alt={`${item.title} preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className={`${item.theme === "Bottles" ? "object-contain p-4" : "object-cover"} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                      />
                    ) : null}
                  </div>

                  <div className="p-4">
                    <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {item.theme}
                    </p>
                    <h2 className="font-heading text-lg font-medium text-foreground">{item.title}</h2>
                    {item.subtitle ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.subtitle}</p>
                    ) : null}
                    <p className="mt-3 text-sm font-medium text-primary">
                      {formatShopPrice(item.price)}
                    </p>
                  </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      const favorite: FavoriteItem = {
                        slug: item.slug,
                        href: `${productBasePath}/${item.slug}`,
                        title: item.title,
                        subtitle: item.subtitle,
                        theme: item.theme,
                        imageSrc: item.imageSrc,
                        price: getShopPrice(item.price),
                        quantity: 1,
                      }
                      toggleFavorite(favorite)
                    }}
                    className={`absolute right-3 top-3 z-10 flex size-8 items-center justify-center rounded-full bg-background/90 transition-colors ${isFavorite(item.slug) ? "text-primary" : "text-foreground hover:text-primary"}`}
                    aria-label={isFavorite(item.slug) ? `Remove ${item.title} from favourites` : `Add ${item.title} to favourites`}
                  >
                    <Heart className={`size-4 ${isFavorite(item.slug) ? "fill-current" : ""}`} />
                  </button>
                </article>
              ))}
            </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
