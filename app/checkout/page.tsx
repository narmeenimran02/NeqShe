"use client"

import Link from "next/link"
import { useState } from "react"
import { useBasket } from "@/components/basket-provider"
import { SiteFooter } from "@/components/site-footer"

export default function CheckoutPage() {
  const { basketItems, basketTotal } = useBasket()
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)

  const handleCheckout = async () => {
    if (!basketItems.length) {
      setCheckoutError("Your basket is empty.")
      return
    }

    setIsCheckingOut(true)
    setCheckoutError(null)

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: basketItems }),
      })

      const data = await response.json()

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Unable to start checkout.")
      }

      window.location.href = data.url
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : "Unable to start checkout.")
      setIsCheckingOut(false)
    }
  }

  return (
    <div className="min-h-dvh bg-background">
      <main className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-5 lg:px-6 lg:py-24">
        <Link href="/basket" className="text-sm font-medium text-primary hover:underline">
          ← Back to basket
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-border bg-card p-6 shadow-sm">
            <h1 className="font-heading text-3xl font-medium text-foreground">Checkout</h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Got everything you need?
            </p>

            <div className="mt-8 space-y-4">
              {basketItems.length ? (
                basketItems.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-border bg-background/70 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-medium text-foreground">{item.title}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{item.theme}</p>
                      </div>
                      <p className="text-sm font-medium text-primary">{item.quantity} × £{item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                  Your basket is empty. Add an item before checkout.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[32px] border border-border bg-card p-6 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary">Order summary</p>
            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>£{basketTotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex items-center justify-between font-semibold text-foreground">
                <span>Total</span>
                <span>£{basketTotal.toFixed(2)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="mt-8 w-full rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isCheckingOut ? "Preparing checkout..." : "Continue to Stripe"}
            </button>
            {checkoutError ? <p className="mt-3 text-sm text-destructive">{checkoutError}</p> : null}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
