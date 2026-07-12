"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useBasket } from "@/components/basket-provider"
import type { ShopProduct } from "@/lib/shop-data"

type ProductDetailViewProps = {
  product: ShopProduct
  backHref: string
  backLabel: string
}

export function ProductDetailView({ product, backHref, backLabel }: ProductDetailViewProps) {
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [showAddedToast, setShowAddedToast] = useState(false)
  const { addItem } = useBasket()

  const images = product.images ?? [product.imageSrc ?? "/placeholder.jpg"]
  const unitPrice = product.price ?? 24
  const totalPrice = unitPrice * quantity

  const showPreviousImage = () => {
    setActiveImage((current) => (current === 0 ? images.length - 1 : current - 1))
  }

  const showNextImage = () => {
    setActiveImage((current) => (current === images.length - 1 ? 0 : current + 1))
  }

  const handleAddToBasket = () => {
    addItem({ title: product.title, theme: product.theme, imageSrc: product.imageSrc, price: unitPrice, quantity })
    setShowAddedToast(true)
    window.setTimeout(() => setShowAddedToast(false), 1800)
  }

  return (
    <div className="min-h-dvh bg-background">
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Link href={backHref} className="mb-8 inline-flex text-sm font-medium text-primary hover:underline">
          {backLabel}
        </Link>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="mx-auto w-full max-w-md">
            <div className="relative overflow-hidden rounded-[32px] border border-border bg-card">
              <div className="relative aspect-[4/5]">
                <Image
                  src={images[activeImage] || "/placeholder.jpg"}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPreviousImage}
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-xl text-foreground backdrop-blur"
                    aria-label="Previous image"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={showNextImage}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-xl text-foreground backdrop-blur"
                    aria-label="Next image"
                  >
                    ›
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary">{product.theme}</p>
            <h1 className="mt-3 font-heading text-4xl font-medium text-foreground">{product.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{product.description}</p>

            <div className="mt-8 rounded-3xl border border-border bg-card p-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Price</span>
                <span className="font-semibold text-foreground">£{totalPrice.toFixed(2)}</span>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Quantity</span>
                <div className="flex items-center gap-3 rounded-full border border-border px-3 py-2">
                  <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="text-lg leading-none text-foreground">−</button>
                  <span className="min-w-6 text-center font-medium text-foreground">{quantity}</span>
                  <button type="button" onClick={() => setQuantity((value) => value + 1)} className="text-lg leading-none text-foreground">+</button>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAddToBasket}
                className="mt-6 w-full rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Add to basket
              </button>
              <Link href="/checkout" className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary">
                Buy now
              </Link>
            </div>
          </div>
        </div>
      </main>

      {showAddedToast && (
        <div className="fixed bottom-5 right-5 z-50">
          <div className="pointer-events-none absolute inset-x-[-170px] inset-y-[-120px] -z-10 flex items-center justify-center">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((piece) => {
              const colors = ["bg-primary", "bg-accent", "bg-foreground", "bg-pink-400", "bg-yellow-400"]
              const color = colors[piece % colors.length]
              const angle = (piece / 20) * Math.PI * 2
              const radius = 30 + (piece % 6) * 24
              const x = Math.cos(angle) * radius
              const y = Math.sin(angle) * radius
              return (
                <span
                  key={piece}
                  className={`absolute h-3.5 w-3.5 rounded-full ${color}`}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    opacity: 1,
                    animation: "pop 0.25s ease-out forwards",
                    boxShadow: "0 0 0 2px rgba(255,255,255,0.7)",
                  }}
                />
              )
            })}
          </div>
          <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-background/95 px-4 py-3 text-sm font-medium text-foreground shadow-[0_10px_35px_rgba(0,0,0,0.15)] backdrop-blur animate-[bounce_0.3s_ease-out]">
            <span className="text-base">✨</span>
            <span>Added to basket</span>
          </div>
        </div>
      )}
    </div>
  )
}
