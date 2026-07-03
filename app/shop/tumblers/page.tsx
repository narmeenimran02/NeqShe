import { DesignGallery } from "@/components/design-gallery"

const designs = [
  {
    title: "Father's Day Tumbler",
    subtitle: "Bold, classic, and personal.",
    imageSrc: "/shop/tumblers.jpg",
    theme: "Fathers Day",
  },
  {
    title: "Teacher Gift Tumbler",
    subtitle: "Warm and thoughtful.",
    imageSrc: "/shop/tumblers.jpg",
    theme: "Teachers",
  },
  {
    title: "Mum's Keepsake Tumbler",
    subtitle: "Soft and sentimental.",
    imageSrc: "/shop/tumblers.jpg",
    theme: "Mothers",
  },
  {
    title: "Family Tumbler",
    subtitle: "A gift with heart.",
    imageSrc: "/shop/tumblers.jpg",
    theme: "Family",
  },
  {
    title: "Birthday Tumbler",
    subtitle: "Bright and celebratory.",
    imageSrc: "/shop/tumblers.jpg",
    theme: "Occasions",
  },
]

export default function TumblersPage() {
  return (
    <DesignGallery
      eyebrow="Shop"
      title="Tumblers designs"
      description="Browse personalised tumbler designs by theme and occasion."
      backHref="/shop"
      items={designs}
    />
  )
}
