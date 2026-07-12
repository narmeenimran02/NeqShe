import Image from "next/image"
import Link from "next/link"
import { Camera, Mail } from "lucide-react"

const COLS = [
  {
    title: "Shop",
    links: [
      { label: "Tumblers", href: "/shop/tumblers" },
      { label: "Mugs", href: "/shop/mugs" },
      { label: "Badges", href: "/shop/magnets-badges" },
      { label: "Magnets", href: "/shop/magnets-badges" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
      { label: "Care guide", href: "/care-guide" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Our story", href: "/about#our-story" },
      { label: "Wholesale", href: "/about#wholesale" },
      { label: "Contact", href: "/about#contact" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Image
              src="/neqshe-logo.png"
              alt="NeqShe"
              width={420}
              height={150}
              className="h-36 w-auto object-contain"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Personalised, sublimation-printed products. Modern craft with a
              homemade soul.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href="#"
                aria-label="Instagram"
                className="flex size-9 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-primary hover:text-primary"
              >
                <Camera className="size-4" />
              </Link>
              <Link
                href="#"
                aria-label="Email"
                className="flex size-9 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-primary hover:text-primary"
              >
                <Mail className="size-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLS.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold tracking-wide text-foreground">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Neqshe. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary">
              Privacy
            </Link>
            <Link href="#" className="hover:text-primary">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
