"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronDown, Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react"
import { useBasket } from "@/components/basket-provider"

const CATEGORIES = [
  { label: "Shop all", href: "/shop" },
  { label: "Bottles", href: "/shop/bottles" },
  { label: "Tumblers", href: "/shop/tumblers" },
  { label: "Mugs", href: "/shop/mugs" },
]

const MORE_LINKS = [
  { label: "Personalise", href: "/#personalise" },
  { label: "How it works", href: "/#process" },
  { label: "Our story", href: "/#story" },
  { label: "Care guide", href: "/care-guide" },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { basketCount, favoriteCount } = useBasket()
  const router = useRouter()

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const query = String(formData.get("q") ?? "").trim()

    if (query) {
      router.push(`/shop?q=${encodeURIComponent(query)}`)
    }
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 shadow-sm shadow-foreground/[0.03] backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6 lg:grid-cols-[minmax(150px,1fr)_minmax(280px,2fr)_minmax(245px,1fr)] lg:gap-8 lg:px-8">
        <div className="flex items-center justify-between lg:justify-start">
          <Link href="/" aria-label="NeqShe home" className="shrink-0">
            <Image
              src="/neqshe-logo.png"
              alt="NeqShe"
              width={420}
              height={150}
              priority
              className="h-11 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-secondary lg:hidden"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <form action="/shop" method="get" onSubmit={handleSearch} role="search" className="col-span-2 row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <div className="flex h-11 items-center gap-3 rounded-md border border-border bg-card px-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
            <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <input
              id="site-search"
              type="search"
              name="q"
              placeholder="Search personalised products..."
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <button type="submit" className="hidden text-sm font-medium text-primary hover:underline sm:block">
              Search
            </button>
          </div>
        </form>

        <nav aria-label="Account and shopping" className="hidden items-center justify-end gap-5 lg:flex">
          <Link href="/login" className="inline-flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-primary">
            <UserRound aria-hidden="true" className="size-4" />
            Account
          </Link>
          <Link href="/favourites" className="relative inline-flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-primary">
            <Heart aria-hidden="true" className="size-4" />
            Wishlist
            {favoriteCount > 0 && (
              <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                {favoriteCount}
              </span>
            )}
          </Link>
          <Link href="/basket" className="relative inline-flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-primary">
            <ShoppingBag aria-hidden="true" className="size-4" />
            Cart
            {basketCount > 0 && (
              <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                {basketCount}
              </span>
            )}
          </Link>
        </nav>

        <nav aria-label="Product categories" className="col-span-2 hidden items-center gap-8 border-t border-border/70 pt-3 lg:col-span-3 lg:flex">
          <div className="group relative">
            <Link href="/shop" className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary">
              Shop by category
              <ChevronDown aria-hidden="true" className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 mt-3 w-60 translate-y-1 rounded-md border border-border bg-background p-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {CATEGORIES.map((item) => (
                <Link key={item.href} href={item.href} className="block rounded px-3 py-2.5 text-sm text-foreground/80 transition-colors hover:bg-secondary hover:text-primary">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          {CATEGORIES.slice(1).map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-foreground/75 transition-colors hover:text-primary">
              {item.label}
            </Link>
          ))}
          <Link href="/#personalise" className="ml-auto text-sm text-foreground/75 transition-colors hover:text-primary">
            Personalise
          </Link>
        </nav>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-border bg-background px-4 py-4 sm:px-6 lg:hidden">
          <div className="mx-auto max-w-7xl">
            <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Shop by category</p>
            <ul className="grid grid-cols-2 gap-1">
              {CATEGORIES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={closeMenu} className="block rounded-md px-3 py-2.5 text-sm text-foreground/85 transition-colors hover:bg-secondary hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="my-3 border-t border-border" />
            <ul className="grid grid-cols-2 gap-1">
              <li><Link href="/login" onClick={closeMenu} className="block rounded-md px-3 py-2.5 text-sm hover:bg-secondary">Account</Link></li>
              <li><Link href="/basket" onClick={closeMenu} className="block rounded-md px-3 py-2.5 text-sm hover:bg-secondary">Cart ({basketCount})</Link></li>
              <li><Link href="/favourites" onClick={closeMenu} className="block rounded-md px-3 py-2.5 text-sm hover:bg-secondary">Wishlist ({favoriteCount})</Link></li>
              {MORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={closeMenu} className="block rounded-md px-3 py-2.5 text-sm hover:bg-secondary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  )
}
