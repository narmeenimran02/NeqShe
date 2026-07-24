import { DesignGallery } from "@/components/design-gallery"
import { MugCarousel } from "@/components/mug-carousel"
import { mugProducts } from "@/lib/shop-data"

export default function MugsPage() {
  return (
    <>
      <MugCarousel />
      <DesignGallery
        eyebrow="Shop"
        title="Mugs designs"
        description="Browse personalised mug designs by theme and occasion."
        backHref="/shop"
        items={mugProducts}
        productBasePath="/shop/mugs"
      />
    </>
  )
}
