"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useBasket } from "@/components/basket-provider"
import { formatShopPrice } from "@/lib/shop-data"
import { SiteFooter } from "@/components/site-footer"

export default function FavouritesPage() {
  const { favoriteItems, toggleFavorite, addItem } = useBasket()
  const router = useRouter()

  const addFavoriteToBasket = (item: (typeof favoriteItems)[number]) => {
    addItem({
      title: item.title,
      theme: item.theme,
      imageSrc: item.imageSrc,
      price: item.price,
      quantity: 1,
    })
    router.push("/checkout")
  }

  const addAllToBasket = () => {
    favoriteItems.forEach((item) => {
      addItem({
        title: item.title,
        theme: item.theme,
        imageSrc: item.imageSrc,
        price: item.price,
        quantity: 1,
      })
    })
  }

  return (
    <div className="min-h-dvh bg-background">
      <main className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-5 lg:px-6 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary">Saved pieces</p>
            <h1 className="mt-2 font-heading text-4xl font-medium text-foreground">Your favourites</h1>
          </div>
          <Link href="/shop" className="text-sm font-medium text-primary hover:underline">Continue shopping</Link>
        </div>

        {favoriteItems.length ? (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {favoriteItems.map((item) => (
                <article key={item.slug} className="overflow-hidden rounded-2xl border border-border bg-card">
                  <Link href={item.href} className="block">
                    <div className="relative aspect-square bg-secondary/30">
                      <Image src={item.imageSrc || "/placeholder.jpg"} alt={item.title} fill className="object-cover" />
                    </div>
                    <div className="p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{item.theme}</p>
                      <h2 className="mt-1 font-heading text-xl text-foreground">{item.title}</h2>
                      <p className="mt-3 font-medium text-primary">{formatShopPrice(item.price)}</p>
                    </div>
                  </Link>
                  <div className="flex gap-2 px-4 pb-4">
                    <button type="button" onClick={() => toggleFavorite(item)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border px-3 py-2 text-sm text-foreground hover:border-primary hover:text-primary">
                      <Trash2 className="size-4" /> Remove
                    </button>
                    <button type="button" onClick={() => addFavoriteToBasket(item)} className="inline-flex flex-1 items-center justify-center rounded-full bg-primary px-3 py-2 text-sm text-primary-foreground hover:bg-primary/90">
                      Checkout
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-end gap-3">
              <button type="button" onClick={addAllToBasket} className="rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground hover:border-primary hover:text-primary">Add all to basket</button>
              <button type="button" onClick={() => { addAllToBasket(); router.push("/checkout") }} className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">Checkout favourites</button>
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
            <Heart className="mx-auto size-8 text-primary" />
            <h2 className="mt-4 font-heading text-2xl text-foreground">No favourites yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">Tap the heart on a product to save it here.</p>
            <Link href="/shop" className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">Browse the shop</Link>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}