export type ShopProduct = {
  slug: string
  title: string
  subtitle?: string
  imageSrc?: string
  previewSrc?: string
  theme: string
  price?: number
  description?: string
  images?: string[]
}

export const mugProducts: ShopProduct[] = [
  {
    slug: "fathers-day-mug",
    title: "Father's Day Mug",
    subtitle: "Classic and heartfelt.",
    imageSrc: "/shop/mugs-placeholder-1.jpg",
    previewSrc: "/shop/mugs-placeholder-1-hover.jpg",
    theme: "Fathers Day",
    price: 24,
    description: "A thoughtful mug with a personalised design made for gifting.",
    images: ["/shop/mugs-placeholder-1.jpg", "/shop/mugs-placeholder-1-hover.jpg"],
  },
  {
    slug: "teacher-mug",
    title: "Teacher Mug",
    subtitle: "A thoughtful desk favourite.",
    imageSrc: "/shop/mugs-placeholder-2.jpg",
    previewSrc: "/shop/mugs-placeholder-2-hover.jpg",
    theme: "Teachers",
    price: 24,
    description: "A practical and personal gift for teachers and mentors.",
    images: ["/shop/mugs-placeholder-2.jpg", "/shop/mugs-placeholder-2-hover.jpg"],
  },
  {
    slug: "mothers-day-mug",
    title: "Mother's Day Mug",
    subtitle: "Soft, warm, and personal.",
    imageSrc: "/shop/mugs-placeholder-3.jpg",
    previewSrc: "/shop/mugs-placeholder-3-hover.jpg",
    theme: "Mothers",
    price: 24,
    description: "A charming mug for celebrating mums and mother figures.",
    images: ["/shop/mugs-placeholder-3.jpg", "/shop/mugs-placeholder-3-hover.jpg"],
  },
  {
    slug: "family-mug",
    title: "Family Mug",
    subtitle: "Perfect for shared mornings.",
    imageSrc: "/shop/mugs-placeholder-4.jpg",
    previewSrc: "/shop/mugs-placeholder-4-hover.jpg",
    theme: "Family",
    price: 24,
    description: "A cosy mug design that brings family memories into everyday use.",
    images: ["/shop/mugs-placeholder-4.jpg", "/shop/mugs-placeholder-4-hover.jpg"],
  },
  {
    slug: "birthday-mug",
    title: "Birthday Mug",
    subtitle: "Bright and celebratory.",
    imageSrc: "/shop/mugs-placeholder-5.jpg",
    previewSrc: "/shop/mugs-placeholder-5-hover.jpg",
    theme: "Occasions",
    price: 24,
    description: "A joyful mug for birthdays, celebrations, and personal keepsakes.",
    images: ["/shop/mugs-placeholder-5.jpg", "/shop/mugs-placeholder-5-hover.jpg"],
  },
]

export const tumblerProducts: ShopProduct[] = [
  {
    slug: "fathers-day-tumbler",
    title: "Father's Day Tumbler",
    subtitle: "A keepsake that travels beautifully.",
    imageSrc: "/shop/tumblers-placeholder-1.jpg",
    previewSrc: "/shop/tumblers-placeholder-1-hover.jpg",
    theme: "Fathers Day",
    price: 28,
    description: "A premium tumbler with a personal design for everyday carry.",
    images: ["/shop/tumblers-placeholder-1.jpg", "/shop/tumblers-placeholder-1-hover.jpg"],
  },
  {
    slug: "teacher-gift-tumbler",
    title: "Teacher Gift Tumbler",
    subtitle: "Practical, personal, and thoughtful.",
    imageSrc: "/shop/tumblers-placeholder-2.jpg",
    previewSrc: "/shop/tumblers-placeholder-2-hover.jpg",
    theme: "Teachers",
    price: 28,
    description: "A stylish tumbler for teachers who deserve a little extra care.",
    images: ["/shop/tumblers-placeholder-2.jpg", "/shop/tumblers-placeholder-2-hover.jpg"],
  },
  {
    slug: "mums-keepsake-tumbler",
    title: "Mum's Keepsake Tumbler",
    subtitle: "Soft details for a timeless gift.",
    imageSrc: "/shop/tumblers-placeholder-3.jpg",
    previewSrc: "/shop/tumblers-placeholder-3-hover.jpg",
    theme: "Mothers",
    price: 28,
    description: "A handmade-feeling tumbler made to be treasured.",
    images: ["/shop/tumblers-placeholder-3.jpg", "/shop/tumblers-placeholder-3-hover.jpg"],
  },
  {
    slug: "family-tumbler",
    title: "Family Tumbler",
    subtitle: "Perfect for shared routines and memories.",
    imageSrc: "/shop/tumblers-placeholder-4.jpg",
    previewSrc: "/shop/tumblers-placeholder-4-hover.jpg",
    theme: "Family",
    price: 28,
    description: "A personalised tumbler that fits family moments beautifully.",
    images: ["/shop/tumblers-placeholder-4.jpg", "/shop/tumblers-placeholder-4-hover.jpg"],
  },
  {
    slug: "birthday-tumbler",
    title: "Birthday Tumbler",
    subtitle: "A bright, celebratory everyday essential.",
    imageSrc: "/shop/tumblers-placeholder-5.jpg",
    previewSrc: "/shop/tumblers-placeholder-5-hover.jpg",
    theme: "Occasions",
    price: 28,
    description: "A cheerful tumbler for birthdays and special events.",
    images: ["/shop/tumblers-placeholder-5.jpg", "/shop/tumblers-placeholder-5-hover.jpg"],
  },
]
