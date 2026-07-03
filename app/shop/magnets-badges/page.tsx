import { ShopPageShell } from "@/components/shop-page-shell"

const products = [
  {
    name: "Classic Magnet",
    subtitle: "Small and sweet",
    description: "A simple, personal keepsake for fridges, lockers, and gift bags.",
  },
  {
    name: "Badge Set",
    subtitle: "Made to gift",
    description: "Perfect for birthdays, events, and memorable little moments.",
  },
  {
    name: "Custom Shapes",
    subtitle: "Your design, your way",
    description: "Choose a shape, add your artwork, and make it feel truly yours.",
  },
]

export default function MagnetsBadgesPage() {
  return (
    <ShopPageShell
      eyebrow="Shop"
      title="Magnets & Badges"
      description="Personalised keepsakes that feel just as special as the memories they carry."
      items={products}
      backHref="/shop"
    />
  )
}
