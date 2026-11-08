"use client"

import Link from "next/link"
import { useBasket } from "@/components/basket-provider"
import { SiteFooter } from "@/components/site-footer"

export default function BasketPage() {
  const { basketItems, basketCount, basketTotal, removeItem } = useBasket()

  return (
    <div className="min-h-dvh bg-background">
      <main className="mx-auto flex min-h-[calc(100dvh-8rem)] max-w-screen-2xl flex-col px-4 py-16 sm:px-5 lg:px-6 lg:py-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary">Your basket</p>
            <h1 className="mt-2 font-heading text-3xl font-medium text-foreground sm:text-4xl">
              {basketCount} item{basketCount === 1 ? "" : "s"}
            </h1>
          </div>
          <Link href="/shop" className="text-sm font-medium text-primary hover:underline">
            Continue shopping
          </Link>
        </div>

        <div className="grid flex-1 gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            {basketItems.length ? (
              basketItems.map((item) => (
                <div key={item.title} className="rounded-3xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-medium text-foreground">{item.title}</h2>
                      <p className="mt-1 text-sm text-muted-foreground">{item.theme}</p>
                      <p className="mt-3 text-sm font-medium text-primary">
                        {item.quantity} × £{(item.price).toFixed(2)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.title)}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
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
                <span className="font-semibold text-foreground">£{basketTotal.toFixed(2)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Proceed to checkout
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Happy shopping! You can continue to browse our collection and add more items to your basket before proceeding to checkout.
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
