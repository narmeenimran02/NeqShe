import { BadgeCheck, HandHeart, PackageCheck, Sparkles } from "lucide-react"

const ITEMS = [
  { icon: HandHeart, label: "Made with care" },
  { icon: Sparkles, label: "Personal designs" },
  { icon: BadgeCheck, label: "Quality checked" },
  { icon: PackageCheck, label: "Carefully packaged" },
]

export function ValueStrip() {
  return (
    <section aria-label="Why shop with Neqshe" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-screen-2xl grid-cols-2 divide-x divide-y divide-border/70 px-4 sm:grid-cols-4 sm:px-5 sm:divide-y-0 lg:px-6">
        {ITEMS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-3 px-3 py-5 text-center sm:px-4 sm:py-6"
          >
            <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
            <span className="text-xs font-medium text-foreground/85 sm:text-sm">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
