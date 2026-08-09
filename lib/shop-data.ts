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
    slug: "fathers-day-mug",
    title: "Father's Day Mug",
    subtitle: "Classic and heartfelt.",
    imageSrc: "/shop/mugs.jpg",
    previewSrc: "/shop/mugs-hover.jpg",
    theme: "Fathers Day",
    price: 24,
    description: "A thoughtful mug with a personalised design made for gifting.",
    images: ["/shop/mugs.jpg", "/shop/mugs-hover.jpg"],
  },
  {
    slug: "teacher-mug",
    title: "Teacher Mug",
    subtitle: "A thoughtful desk favourite.",
    imageSrc: "/shop/mugs.jpg",
    previewSrc: "/shop/mugs-hover.jpg",
    theme: "Teachers",
    price: 24,
    description: "A practical and personal gift for teachers and mentors.",
    images: ["/shop/mugs.jpg", "/shop/mugs-hover.jpg"],
  },
  {
    slug: "mothers-day-mug",
    title: "Mother's Day Mug",
    subtitle: "Soft, warm, and personal.",
    imageSrc: "/shop/mugs.jpg",
    previewSrc: "/shop/mugs-hover.jpg",
    theme: "Mothers",
    price: 24,
    description: "A charming mug for celebrating mums and mother figures.",
    images: ["/shop/mugs.jpg", "/shop/mugs-hover.jpg"],
  },
  {
    slug: "family-mug",
    title: "Family Mug",
    subtitle: "Perfect for shared mornings.",
    imageSrc: "/shop/mugs.jpg",
    previewSrc: "/shop/mugs-hover.jpg",
    theme: "Family",
    price: 24,
    description: "A cosy mug design that brings family memories into everyday use.",
    images: ["/shop/mugs.jpg", "/shop/mugs-hover.jpg"],
  },
  {
    slug: "birthday-mug",
    title: "Birthday Mug",
    subtitle: "Bright and celebratory.",
    imageSrc: "/shop/mugs.jpg",
    previewSrc: "/shop/mugs-hover.jpg",
    theme: "Occasions",
    price: 24,
    description: "A joyful mug for birthdays, celebrations, and personal keepsakes.",
    images: ["/shop/mugs.jpg", "/shop/mugs-hover.jpg"],
  },
]

export const tumblerProducts: ShopProduct[] = [
  {
    slug: "fathers-day-tumbler",
    title: "Father's Day Tumbler",
    subtitle: "A keepsake that travels beautifully.",
    imageSrc: "/shop/tumblers.jpg",
    previewSrc: "/shop/tumblers-hover.jpg",
    theme: "Fathers Day",
    price: 28,
    description: "A premium tumbler with a personal design for everyday carry.",
    images: ["/shop/tumblers.jpg", "/shop/tumblers-hover.jpg"],
  },
  {
    slug: "teacher-gift-tumbler",
    title: "Teacher Gift Tumbler",
    subtitle: "Practical, personal, and thoughtful.",
    imageSrc: "/shop/tumblers.jpg",
    previewSrc: "/shop/tumblers-hover.jpg",
    theme: "Teachers",
    price: 28,
    description: "A stylish tumbler for teachers who deserve a little extra care.",
    images: ["/shop/tumblers.jpg", "/shop/tumblers-hover.jpg"],
  },
  {
    slug: "mums-keepsake-tumbler",
    title: "Mum's Keepsake Tumbler",
    subtitle: "Soft details for a timeless gift.",
    imageSrc: "/shop/tumblers.jpg",
    previewSrc: "/shop/tumblers-hover.jpg",
    theme: "Mothers",
    price: 28,
    description: "A handmade-feeling tumbler made to be treasured.",
    images: ["/shop/tumblers.jpg", "/shop/tumblers-hover.jpg"],
  },
  {
    slug: "family-tumbler",
    title: "Family Tumbler",
    subtitle: "Perfect for shared routines and memories.",
    imageSrc: "/shop/tumblers.jpg",
    previewSrc: "/shop/tumblers-hover.jpg",
    theme: "Family",
    price: 28,
    description: "A personalised tumbler that fits family moments beautifully.",
    images: ["/shop/tumblers.jpg", "/shop/tumblers-hover.jpg"],
  },
  {
    slug: "birthday-tumbler",
    title: "Birthday Tumbler",
    subtitle: "A bright, celebratory everyday essential.",
    imageSrc: "/shop/tumblers.jpg",
    previewSrc: "/shop/tumblers-hover.jpg",
    theme: "Occasions",
    price: 28,
    description: "A cheerful tumbler for birthdays and special events.",
    images: ["/shop/tumblers.jpg", "/shop/tumblers-hover.jpg"],
  },
]

export const magnetProducts: ShopProduct[] = [
  {
    slug: "personalised-magnet",
    title: "Personalised Magnet",
    subtitle: "A little keepsake with a big feeling.",
    imageSrc: "/shop/magnets-badges.jpg",
    previewSrc: "/shop/magnets-badges-hover.jpg",
    theme: "Keepsakes",
    price: 8,
    description: "A personalised magnet made for fridges, lockers, gifts, and everyday memories.",
    images: ["/shop/magnets-badges.jpg", "/shop/magnets-badges-hover.jpg"],
  },
  {
    slug: "custom-badge",
    title: "Custom Badge",
    subtitle: "A wearable piece of your story.",
    imageSrc: "/shop/magnets-badges-hover.jpg",
    previewSrc: "/shop/magnets-badges.jpg",
    theme: "Keepsakes",
    price: 6,
    description: "A small custom badge designed to add personality to bags, jackets, and gifts.",
    images: ["/shop/magnets-badges-hover.jpg", "/shop/magnets-badges.jpg"],
  },
]
