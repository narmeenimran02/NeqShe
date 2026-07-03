import { ShopPageShell } from "@/components/shop-page-shell"

const products = [
  {
    name: "Classic Tumbler",
    subtitle: "Everyday carry",
    description: "A sleek, personal tumbler made for daily routines and travel.",
  },
  {
    name: "Soft Touch Tumbler",
    subtitle: "Comfort in hand",
    description: "A smooth finish with bold personal design details that stand out.",
  },
  {
    name: "Studio Tumbler",
    subtitle: "Made to impress",
    description: "A polished, modern pick for gifts, events, and custom collections.",
  },
]

export default function TumblersPage() {
  return (
    <ShopPageShell
      eyebrow="Shop"
      title="Tumblers"
      description="Custom tumblers with a clean, personal finish built for everyday use."
      items={products}
      backHref="/shop"
    />
  )
}
