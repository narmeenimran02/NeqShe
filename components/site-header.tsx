"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, Menu, ShoppingBag, X } from "lucide-react"
import { useBasket } from "@/components/basket-provider"

const CATEGORIES = [
  { label: "Bottles", href: "/shop/bottles" },
  { label: "Tumblers", href: "/shop/tumblers" },
  { label: "Mugs", href: "/shop/mugs" },
]

const MORE_LINKS = [
  { label: "How it works", href: "/#process" },
  { label: "Our story", href: "/#story" },
  { label: "Care guide", href: "/care-guide" },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { basketCount, favoriteCount } = useBasket()

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 shadow-sm shadow-foreground/[0.03] backdrop-blur-md">
        <div className="mx-auto flex min-h-24 max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
          <Link href="/" aria-label="NeqShe home" className="shrink-0">
            <Image
              src="/neqshe-logo.png"
              alt="NeqShe"
              width={420}
              height={150}
              priority
              className="h-16 w-auto scale-125 object-contain sm:h-20"
            />
          </Link>

          <div className="flex items-center gap-3 sm:gap-6">
            <nav aria-label="Shopping" className="flex items-center gap-3 sm:gap-6">
              <Link href="/favourites" className="relative inline-flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-primary">
                <Heart aria-hidden="true" className="size-5" />
                <span className="hidden sm:inline">Wishlist</span>
                {favoriteCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground sm:static">
                    {favoriteCount}
                  </span>
                )}
              </Link>
              <Link href="/basket" className="relative inline-flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-primary">
                <ShoppingBag aria-hidden="true" className="size-5" />
                <span className="hidden sm:inline">Cart</span>
                {basketCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground sm:static">
                    {basketCount}
                  </span>
                )}
              </Link>
            </nav>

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
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" aria-label="More navigation" className="border-t border-border bg-background px-4 py-3 sm:px-6 lg:hidden">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1">
              {MORE_LINKS.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeMenu} className="block rounded-md px-3 py-2.5 text-sm hover:bg-secondary">
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      <nav aria-label="Product categories" className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 overflow-x-auto px-4 pt-3 pb-0 sm:gap-12 sm:px-6 lg:px-8">
          {CATEGORIES.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  )
}
