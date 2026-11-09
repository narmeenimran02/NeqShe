export type ShopProduct = {
  slug: string
  title: string
  subtitle?: string
  imageSrc?: string
  previewSrc?: string
  theme: string
  price?: number | string
  description?: string
  images?: string[]
  specifications?: string[]
}

export function getShopPrice(price?: number | string) {
  const parsedPrice = typeof price === "number" ? price : Number.parseFloat(price ?? "")
  return Number.isFinite(parsedPrice) ? parsedPrice : 24
}

export function formatShopPrice(price?: number | string) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(getShopPrice(price))
}

export const mugProducts: ShopProduct[] = [
  {
    slug: "coffee-makes-everything-better-mug",
    title: "Coffee Makes Everything Better Mug",
    subtitle: "A little reminder to enjoy your coffee.",
    imageSrc: "/products/trending/coffee-mug.jpg",
    theme: "Mugs",
    price: 28,
    description: "A cheerful mug design for making every coffee break feel better.",
    images: ["/products/trending/coffee-mug.jpg"],
  },
]

export const tumblerProducts: ShopProduct[] = [
  {
    slug: "be-you-tiful-tumbler",
    title: "Be You Tiful Tumbler",
    subtitle: "A colourful reminder to be unapologetically yourself.",
    imageSrc: "/products/trending/be-you-tumbler.jpg",
    theme: "Tumblers",
    price: 28,
    description: "A sleek tumbler with a bright, uplifting design for everyday use.",
    images: ["/products/trending/be-you-tumbler.jpg"],
    specifications: [
      "Suitable for hot and cold drinks",
      "Includes a metal straw and cleaner",
      "20oz capacity",
      "Stainless steel",
    ],
  },
  {
    slug: "personalised-initial-tumbler",
    title: "Personalised Initial Tumbler",
    subtitle: "Make your everyday tumbler your own.",
    imageSrc: "/products/trending/personalised-initial-tumbler.jpg",
    theme: "Personalised Tumblers",
    price: 28,
    description: "A personalised tumbler featuring an initial design.",
    images: ["/products/trending/personalised-initial-tumbler.jpg"],
  },
  {
    slug: "be-your-own-hero-tumbler",
    title: "Be Your Own Hero Tumbler",
    subtitle: "A daily dose of encouragement to take with you.",
    imageSrc: "/products/trending/be-your-own-hero-tumbler.jpg",
    theme: "Tumblers",
    price: 28,
    description: "An inspirational tumbler designed to brighten your day.",
    images: ["/products/trending/be-your-own-hero-tumbler.jpg"],
  },
  {
    slug: "take-time-for-yourself-tumbler",
    title: "Take Time for Yourself Tumbler",
    subtitle: "A gentle nudge to make space for yourself.",
    imageSrc: "/products/trending/take-time-for-yourself-tumbler.jpg",
    theme: "Tumblers",
    price: 28,
    description: "A thoughtful tumbler made to remind you to take a moment for yourself.",
    images: ["/products/trending/take-time-for-yourself-tumbler.jpg"],
  },
]

export const bottleProducts: ShopProduct[] = [
  {
    slug: "run-your-race-bottle",
    title: "Run Your Race Bottle",
    subtitle: "Keep going at your own pace.",
    imageSrc: "/products/trending/run-your-race-bottle.jpg",
    theme: "Bottles",
    price: 28,
    description: "An encouraging bottle design to keep you moving through the day.",
    images: ["/products/trending/run-your-race-bottle.jpg"],
  },
  {
    slug: "personalised-bottle",
    title: "Personalised Name Bottle",
    subtitle: "Your name on your everyday essential.",
    imageSrc: "/products/trending/personalised-bottle.jpg",
    theme: "Bottles",
    price: 28,
    description: "A reusable bottle finished with a personal name design.",
    images: ["/products/trending/personalised-bottle.jpg"],
  },
  {
    slug: "strong-enough-bottle",
    title: "Strong Enough Bottle",
    subtitle: "A reminder of the strength you already have.",
    imageSrc: "/products/trending/strong-enough-bottle.jpg",
    theme: "Bottles",
    price: 28,
    description: "An uplifting bottle design to take along wherever you go.",
    images: ["/products/trending/strong-enough-bottle.jpg"],
  },
  {
    slug: "personalised-kids-bottle",
    title: "Personalised Kids Bottle",
    subtitle: "A personal bottle for little adventures.",
    imageSrc: "/products/trending/personalised-kids-bottle.jpg",
    theme: "Bottles",
    price: 28,
    description: "A fun personalised bottle made for kids to take on the go.",
    images: ["/products/trending/personalised-kids-bottle.jpg"],
  },
]
