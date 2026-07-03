import Image from "next/image"
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

type ShopItem = {
  name: string
  subtitle: string
  description: string
  href?: string
  imageSrc?: string
  hoverImageSrc?: string
}

type ShopPageShellProps = {
  eyebrow?: string
  title: string
  description: string
  intro?: string
  items: ShopItem[]
  backHref?: string
}

export function ShopPageShell({
  eyebrow = "The shop",
  title,
  description,
  intro,
  items,
  backHref,
}: ShopPageShellProps) {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
            {eyebrow}
          </p>
          <h1 className="font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        {backHref ? (
          <div className="mb-8">
            <Link href={backHref} className="text-sm font-medium text-primary hover:underline">
              ← Back to all collections
            </Link>
          </div>
        ) : null}

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const card = (
              <article className="flex h-full flex-col justify-between bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-secondary/50">
                <div>
                  <div className="relative mb-6 overflow-hidden rounded-xl border border-border/70 bg-secondary/30">
                    <div className="relative aspect-4/3">
                      {item.imageSrc ? (
                        <>
                          <Image
                            src={item.imageSrc}
                            alt={item.name}
                            fill
                            className="object-cover transition-opacity duration-300 group-hover:opacity-0"
                          />
                          {item.hoverImageSrc ? (
                            <Image
                              src={item.hoverImageSrc}
                              alt={`${item.name} preview`}
                              fill
                              className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                            />
                          ) : null}
                        </>
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                          Image coming soon
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
                    Custom pieces
                  </p>
                  <h2 className="font-heading text-2xl font-medium text-foreground">
                    {item.name}
                  </h2>
                  <p className="mt-3 text-sm font-medium uppercase tracking-[0.24em] text-primary">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center text-sm font-medium text-primary">
                  {item.href ? "View collection →" : "Coming soon"}
                </span>
              </article>
            )

            return item.href ? (
              <Link key={item.name} href={item.href} className="group block">
                {card}
              </Link>
            ) : (
              <div key={item.name}>{card}</div>
            )
          })}
        </div>

      </main>
      <SiteFooter />
    </div>
  )
}
