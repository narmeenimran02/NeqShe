import { ShopPageShell } from "@/components/shop-page-shell"

const collections = [
  {
    name: "Tumblers",
    subtitle: "Daily essentials",
    description:
      "Sublimated tumblers made to travel with your style and personality.",
    href: "/shop/tumblers",
    imageSrc: "/shop/tumblers.jpg",
    hoverImageSrc: "/shop/tumblers-hover.jpg",
  },
  {
    name: "Mugs",
    subtitle: "Morning favourites",
    description:
      "Custom mugs with names, dates, and artwork made for cosy routines.",
    href: "/shop/mugs",
    imageSrc: "/shop/mugs.jpg",
    hoverImageSrc: "/shop/mugs-hover.jpg",
  },
  {
    name: "Magnets & Badges",
    subtitle: "Small treasures",
    description:
      "Personalised keepsakes for bags, lockers, gifts, and everyday memories.",
    href: "/shop/magnets-badges",
    imageSrc: "/shop/magnets-badges.jpg",
    hoverImageSrc: "/shop/magnets-badges-hover.jpg",
  },
]

export default function ShopPage() {
  return (
    <ShopPageShell
      title="Shop personalised pieces"
      description="Choose a collection and turn everyday essentials into something personal."
      intro="Each item is made with the same warm, handmade feel as the rest of the NeqShe studio."
      items={collections}
    />
  )
}
