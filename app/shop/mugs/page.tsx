import { ShopPageShell } from "@/components/shop-page-shell"

const products = [
  {
    name: "Everyday Mug",
    subtitle: "Daily ritual",
    description: "A warm, personal favourite for coffee mornings and tea breaks.",
  },
  {
    name: "Gift Mug",
    subtitle: "Made to share",
    description: "Ideal for birthdays, thank-you gifts, and thoughtful little surprises.",
  },
  {
    name: "Studio Mug",
    subtitle: "Creative finish",
    description: "A polished, custom look for your home, desk, or studio space.",
  },
]

export default function MugsPage() {
  return (
    <ShopPageShell
      eyebrow="Shop"
      title="Mugs"
      description="Hand-finished mugs made for cosy mornings and personal gifting."
      items={products}
      backHref="/shop"
    />
  )
}
