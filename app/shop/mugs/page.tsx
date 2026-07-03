import { DesignGallery } from "@/components/design-gallery"

const designs = [
  {
    title: "Father's Day Mug",
    subtitle: "Classic and heartfelt.",
    imageSrc: "/shop/mugs.jpg",
    theme: "Fathers Day",
  },
  {
    title: "Teacher Mug",
    subtitle: "A thoughtful desk favourite.",
    imageSrc: "/shop/mugs.jpg",
    theme: "Teachers",
  },
  {
    title: "Mother's Day Mug",
    subtitle: "Soft, warm, and personal.",
    imageSrc: "/shop/mugs.jpg",
    theme: "Mothers",
  },
  {
    title: "Family Mug",
    subtitle: "Perfect for shared mornings.",
    imageSrc: "/shop/mugs.jpg",
    theme: "Family",
  },
  {
    title: "Birthday Mug",
    subtitle: "Bright and celebratory.",
    imageSrc: "/shop/mugs.jpg",
    theme: "Occasions",
  },
]

export default function MugsPage() {
  return (
    <DesignGallery
      eyebrow="Shop"
      title="Mugs designs"
      description="Browse personalised mug designs by theme and occasion."
      backHref="/shop"
      items={designs}
    />
  )
}
