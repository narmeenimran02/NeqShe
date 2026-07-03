import { DesignGallery } from "@/components/design-gallery"

const designs = [
  {
    title: "Father's Day Magnet",
    subtitle: "Small but meaningful.",
    imageSrc: "/shop/magnets-badges.jpg",
    theme: "Fathers Day",
  },
  {
    title: "Teacher Badge",
    subtitle: "A kind little keepsake.",
    imageSrc: "/shop/magnets-badges.jpg",
    theme: "Teachers",
  },
  {
    title: "Mother's Day Badge",
    subtitle: "Soft and sentimental.",
    imageSrc: "/shop/magnets-badges.jpg",
    theme: "Mothers",
  },
  {
    title: "Family Magnet",
    subtitle: "Perfect for memories and milestones.",
    imageSrc: "/shop/magnets-badges.jpg",
    theme: "Family",
  },
  {
    title: "Occasion Badge",
    subtitle: "Lovely for gifting and celebrating.",
    imageSrc: "/shop/magnets-badges.jpg",
    theme: "Occasions",
  },
]

export default function MagnetsBadgesPage() {
  return (
    <DesignGallery
      eyebrow="Shop"
      title="Magnets & Badges designs"
      description="Browse personalised keepsake designs by theme and occasion."
      backHref="/shop"
      items={designs}
    />
  )
}
