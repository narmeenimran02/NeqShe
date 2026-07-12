"use client"

import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useMemo, useState } from "react"
import { useBasket } from "@/components/basket-provider"
import { SiteFooter } from "@/components/site-footer"

type GalleryItem = {
  slug: string
  title: string
  subtitle?: string
  imageSrc?: string
  previewSrc?: string
  theme: string
  price?: number
}

type DesignGalleryProps = {
  eyebrow?: string
  title: string
  description: string
  backHref: string
  items: GalleryItem[]
  productBasePath: string
}

export function DesignGallery({
  eyebrow = "Shop",
  title,
  description,
  backHref,
  items,
  productBasePath,
}: DesignGalleryProps) {
  const [activeFilter, setActiveFilter] = useState("All")
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const { basketCount } = useBasket()

  const filters = useMemo<string[]>(() => {
    const uniqueFilters = new Set(items.map((item: GalleryItem) => item.theme))
    return ["All", ...Array.from(uniqueFilters)]
  }, [items])

  const visibleItems =
    activeFilter === "All" ? items : items.filter((item: GalleryItem) => item.theme === activeFilter)

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter)
    setMobileFiltersOpen(false)
  }

  return (
    <div className="min-h-dvh bg-background">
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
            {eyebrow}
          </p>
          <h1 className="font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{description}</p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link href={backHref} className="text-sm font-medium text-primary hover:underline">
            ← Back to all collections
          </Link>
          <Link
            href="/basket"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Basket ({basketCount})
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
          <div className="lg:block">
            <div className="mb-4 flex items-center justify-between rounded-2xl border border-border bg-card p-4 lg:hidden">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
                Filter themes
              </p>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((open) => !open)}
                className="flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm text-foreground"
              >
                {mobileFiltersOpen ? <X className="size-4" /> : <Menu className="size-4" />}
                {mobileFiltersOpen ? "Close" : "Menu"}
              </button>
            </div>

            <aside className="hidden rounded-2xl border border-border bg-card p-6 lg:block">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
                Themes
              </p>
              <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
                {filters.map((filter) => {
                  const isActive = filter === activeFilter

                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => handleFilterChange(filter)}
                      className={`border-0 bg-transparent px-0 py-2 text-left text-sm transition-colors ${
                        isActive ? "font-medium text-primary" : "text-foreground/80 hover:text-primary"
                      }`}
                    >
                      {filter}
                    </button>
                  )
                })}
              </div>
            </aside>

            {mobileFiltersOpen ? (
              <div className="rounded-2xl border border-border bg-card p-4 lg:hidden">
                <div className="flex flex-wrap gap-2">
                  {filters.map((filter) => {
                    const isActive = filter === activeFilter

                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => handleFilterChange(filter)}
                        className={`rounded-full border px-3 py-2 text-sm transition-colors ${
                          isActive
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border text-foreground/80 hover:border-primary hover:text-primary"
                        }`}
                      >
                        {filter}
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : null}
          </div>

          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
                {visibleItems.length} designs
              </p>
              <p className="text-sm text-muted-foreground">
                {activeFilter === "All" ? "Showing all themes" : activeFilter}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visibleItems.map((item) => (
                <Link
                  key={item.slug}
                  href={`${productBasePath}/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-card text-left"
                >
                  <div className="relative aspect-4/5 overflow-hidden">
                    <Image
                      src={item.imageSrc || "/placeholder.jpg"}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-opacity duration-300 group-hover:opacity-0"
                    />
                    {item.previewSrc ? (
                      <Image
                        src={item.previewSrc}
                        alt={`${item.title} preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    ) : null}
                  </div>

                  <div className="p-5">
                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.24em] text-primary">
                      {item.theme}
                    </p>
                    <h2 className="font-heading text-xl font-medium text-foreground">{item.title}</h2>
                    {item.subtitle ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.subtitle}</p>
                    ) : null}
                    <p className="mt-4 text-sm font-medium text-primary">
                      From £{(item.price ?? 24).toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
