"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

type GalleryItem = {
  title: string
  subtitle?: string
  imageSrc?: string
  previewSrc?: string
  theme: string
}

type DesignGalleryProps = {
  eyebrow?: string
  title: string
  description: string
  backHref: string
  items: GalleryItem[]
}

export function DesignGallery({
  eyebrow = "Shop",
  title,
  description,
  backHref,
  items,
}: DesignGalleryProps) {
  const [activeFilter, setActiveFilter] = useState("All")

  const filters = useMemo(() => {
    const uniqueFilters = Array.from(new Set(items.map((item) => item.theme)))
    return ["All", ...uniqueFilters]
  }, [items])

  const visibleItems =
    activeFilter === "All"
      ? items
      : items.filter((item) => item.theme === activeFilter)

  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
            {eyebrow}
          </p>
          <h1 className="font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="mb-8">
          <Link href={backHref} className="text-sm font-medium text-primary hover:underline">
            ← Back to all collections
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-border bg-card p-6">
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
                    onClick={() => setActiveFilter(filter)}
                    className={`border-0 bg-transparent px-0 py-2 text-left text-sm transition-colors ${
                      isActive
                        ? "font-medium text-primary"
                        : "text-foreground/80 hover:text-primary"
                    }`}
                  >
                    {filter}
                  </button>
                )
              })}
            </div>
          </aside>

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
                <div
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <div className="relative aspect-4/5 overflow-hidden">
                    <Image
                      src={item.imageSrc || "/placeholder.jpg"}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.24em] text-primary">
                      {item.theme}
                    </p>
                    <h2 className="font-heading text-xl font-medium text-foreground">
                      {item.title}
                    </h2>
                    {item.subtitle ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.subtitle}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
