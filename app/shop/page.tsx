import { ShopPageShell } from "@/components/shop-page-shell"
import { ShopSearchResults } from "@/components/shop-search-results"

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
    name: "Bottles",
    subtitle: "Made personal",
    description:
      "Reusable bottles with personal designs made for everyday adventures.",
    href: "/shop/bottles",
    imageSrc: "/products/pink.png",
    hoverImageSrc: "/products/pink-hover.png",
  },
]

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q } = await searchParams

  if (q?.trim()) {
    return <ShopSearchResults query={q.trim()} />
  }

  return (
    <ShopPageShell
      title="Shop personalised pieces"
      description="Choose a collection and turn everyday essentials into something personal."
      intro="Each item is made with the same warm, handmade feel as the rest of the NeqShe studio."
      items={collections}
    />
  )
}
