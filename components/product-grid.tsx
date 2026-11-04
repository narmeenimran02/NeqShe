import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const PRODUCTS = [
  {
    name: "Floral bottle",
    desc: "A vivid design for everyday use",
    price: "£28",
    img: "/products/pink.png",
    tag: "Floral",
  },
  {
    name: "Personalised bottle",
    desc: "Make it yours with a name",
    price: "£30",
    img: "/products/pink.png",
    tag: "Personalised",
  },
  {
    name: "Abstract bottle",
    desc: "A soft, modern pattern",
    price: "£28",
    img: "/products/pink.png",
    tag: "New",
  },
]

export function ProductGrid() {
  return (
    <section id="shop" className="bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
              Shop the collection
            </p>
            <h2 className="text-balance font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              Designs to start from, or make your own
            </h2>
          </div>
          <Button
            render={<Link href="#personalise" />}
            variant="outline"
            className="rounded-full border-foreground/20"
          >
            Personalise instead
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <article
              key={p.name}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-4/5 overflow-hidden bg-background">
                <span className="absolute left-4 top-4 z-10 rounded-full bg-primary px-3 py-1 text-xs font-medium tracking-wide text-primary-foreground">
                  {p.tag}
                </span>
                <Image
                  src={p.img || "/placeholder.svg"}
                  alt={p.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`object-contain ${p.img === "/products/pink.png" ? "p-1" : "p-4"} transition-transform duration-500 group-hover:scale-105`}
                />
              </div>
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="font-heading text-xl font-medium text-foreground">
                    {p.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
                <span className="font-heading text-xl font-medium text-primary">
                  {p.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
