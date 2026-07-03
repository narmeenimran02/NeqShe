import { Sparkles, Droplets, Hand, Leaf } from "lucide-react"

const ITEMS = [
  { icon: Hand, label: "Pressed by hand" },
  { icon: Sparkles, label: "Fade-proof prints" },
  { icon: Droplets, label: "Insulated & leak-free" },
  { icon: Leaf, label: "Small-batch made" },
]

export function ValueStrip() {
  return (
    <section className="border-y border-border bg-secondary/60">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-border/70 sm:grid-cols-4 sm:divide-y-0">
        {ITEMS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-3 px-4 py-5 text-center"
          >
            <Icon className="size-5 shrink-0 text-primary" />
            <span className="text-sm font-medium tracking-wide text-foreground/85">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
