"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, ShoppingBag, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useBasket } from "@/components/basket-provider"

const NAV = [
  { label: "Shop", href: "/shop" },
  { label: "Personalise", href: "/#personalise" },
  { label: "How it works", href: "/#process" },
  { label: "Our story", href: "/#story" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [heroVisible, setHeroVisible] = useState(true)
  const pathname = usePathname()
  const { basketCount, favoriteCount } = useBasket()
  const hideHeaderLogo = pathname === "/" && heroVisible

  useEffect(() => {
    if (pathname !== "/") return

    const hero = document.getElementById("home-hero")
    if (!hero) return

    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.intersectionRatio > 0)
    })

    observer.observe(hero)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className={`flex items-center self-center transition-opacity ${hideHeaderLogo ? "pointer-events-none opacity-0 duration-200" : "opacity-100 duration-500"}`}
          aria-label="NeqShe home"
          aria-hidden={hideHeaderLogo}
          tabIndex={hideHeaderLogo ? -1 : undefined}
        >
          <Image
            src="/neqshe-logo.png"
            alt="NeqShe"
            width={420}
            height={150}
            priority
            className="h-30 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm tracking-wide text-foreground/80 transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            render={<Link href="#personalise" />}
            className="hidden rounded-full px-5 sm:inline-flex"
          >
            Start shopping
          </Button>
          <Button
            render={<Link href="/favourites" />}
            variant="ghost"
            size="icon"
            className="relative rounded-full"
            aria-label={`Favourites (${favoriteCount})`}
          >
            <Heart className="size-5" />
            {favoriteCount > 0 ? <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">{favoriteCount}</span> : null}
          </Button>
          <Button
            render={<Link href="/basket" />}
            variant="ghost"
            size="icon"
            className="rounded-full"
            aria-label={`Basket (${basketCount})`}
          >
            <ShoppingBag className="size-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border/70 bg-background px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm text-foreground/80 hover:bg-secondary hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/favourites"
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2.5 text-sm text-foreground/80 hover:bg-secondary hover:text-primary"
              >
                Favourites ({favoriteCount})
              </Link>
            </li>
            <li>
              <Link
                href="/basket"
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2.5 text-sm text-foreground/80 hover:bg-secondary hover:text-primary"
              >
                Basket ({basketCount})
              </Link>
            </li>
            <li className="pt-2">
              <Button
                render={
                  <Link href="#personalise" onClick={() => setOpen(false)} />
                }
                className="w-full rounded-full"
              >
                Start designing
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
