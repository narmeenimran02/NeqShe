"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import { useBasket } from "@/components/basket-provider"
import { SiteFooter } from "@/components/site-footer"

type GalleryItem = {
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
}

export function DesignGallery({
  eyebrow = "Shop",
  title,
  description,
  backHref,
  items,
}: DesignGalleryProps) {
  const [activeFilter, setActiveFilter] = useState("All")
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [lastAddedTitle, setLastAddedTitle] = useState<string | null>(null)

  const { basketItems, basketCount, basketTotal, addItem, removeItem, showBasket, closeBasket, openBasket } =
    useBasket()

  const filters = useMemo<string[]>(() => {
    const uniqueFilters = new Set(items.map((item: GalleryItem) => item.theme))
    return ["All", ...Array.from(uniqueFilters)]
  }, [items])

  const visibleItems =
    activeFilter === "All" ? items : items.filter((item: GalleryItem) => item.theme === activeFilter)

  const handleOpenItem = (item: GalleryItem) => {
    setSelectedItem(item)
    setQuantity(1)
    setLastAddedTitle(null)
  }

  const handleAddToBasket = () => {
    if (!selectedItem) return

    addItem({
      title: selectedItem.title,
      theme: selectedItem.theme,
      imageSrc: selectedItem.imageSrc,
      price: selectedItem.price ?? 24,
      quantity,
    })

    setLastAddedTitle(selectedItem.title)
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
          <button
            type="button"
            onClick={openBasket}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Basket ({basketCount})
          </button>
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
                      isActive ? "font-medium text-primary" : "text-foreground/80 hover:text-primary"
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
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleOpenItem(item)}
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
                      From ${(item.price ?? 24).toFixed(2)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {selectedItem ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">
          <div className="w-full max-w-3xl rounded-[28px] border border-border bg-card p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary">
                  {selectedItem.theme}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-medium text-foreground">
                  {selectedItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedItem(null)
                  setQuantity(1)
                }}
                className="rounded-full border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Close
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
              <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-border bg-secondary/20">
                <Image
                  src={selectedItem.imageSrc || "/placeholder.jpg"}
                  alt={selectedItem.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {selectedItem.subtitle || "A personalised bottle design for thoughtful gifting."}
                  </p>

                  <div className="mt-6 rounded-2xl border border-border bg-background/70 p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Price</span>
                      <span className="font-medium text-foreground">
                        ${(selectedItem.price ?? 24).toFixed(2)} each
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Quantity</span>
                      <div className="flex items-center gap-3 rounded-full border border-border px-3 py-2">
                        <button
                          type="button"
                          onClick={() => setQuantity((value: number) => Math.max(1, value - 1))}
                          className="text-lg leading-none text-foreground"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center font-medium text-foreground">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity((value: number) => value + 1)}
                          className="text-lg leading-none text-foreground"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-semibold text-foreground">
                        ${((selectedItem.price ?? 24) * quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={handleAddToBasket}
                    className="w-full rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Add to basket
                  </button>
                  {lastAddedTitle ? (
                    <p className="text-sm text-muted-foreground">
                      Added to basket. You can keep browsing or open your basket.
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {showBasket ? (
        <div className="fixed inset-0 z-60 overflow-y-auto bg-background">
          <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary">Your basket</p>
                <h2 className="mt-2 font-heading text-3xl font-medium text-foreground">
                  {basketCount} item{basketCount === 1 ? "" : "s"}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBasket}
                className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Close
              </button>
            </div>

            <div className="grid flex-1 gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-4">
                {basketItems.length ? (
                  basketItems.map((item: { title: string; theme: string; price: number; quantity: number }) => (
                    <div key={item.title} className="rounded-3xl border border-border bg-card p-5 shadow-sm">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-medium text-foreground">{item.title}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">{item.theme}</p>
                          <p className="mt-3 text-sm font-medium text-primary">
                            {item.quantity} × ${(item.price).toFixed(2)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.title)}
                          className="text-sm text-muted-foreground hover:text-foreground"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-3xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
                    Your basket is empty. Add a design to get started.
                  </div>
                )}
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary">Summary</p>
                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Items</span>
                    <span>{basketCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Estimated total</span>
                    <span className="font-semibold text-foreground">${basketTotal.toFixed(2)}</span>
                  </div>
                </div>
                <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                  This is a simple demo basket for browsing and gifting ideas.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <SiteFooter />
    </div>
  )
}
