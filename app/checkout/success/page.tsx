import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-dvh bg-background">
      <main className="mx-auto flex min-h-[calc(100dvh-8rem)] max-w-4xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
        <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-3xl shadow-[0_10px_35px_rgba(0,0,0,0.08)]">
          <span className="animate-[bounce_0.5s_ease-out]">✓</span>
          <span className="pointer-events-none absolute inset-0 rounded-full border border-primary/20" />
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary">Payment complete</p>
        <h1 className="mt-4 font-heading text-4xl font-medium text-foreground sm:text-5xl">
          Thanks for your order
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Your Stripe checkout session is ready to be completed.
        </p>
        <Link href="/shop" className="mt-8 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          Continue shopping
        </Link>
      </main>
      <SiteFooter />
    </div>
  )
}
