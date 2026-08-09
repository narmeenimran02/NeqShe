import { DesignGallery } from "@/components/design-gallery"
import { mugProducts } from "@/lib/shop-data"

export default function MugsPage() {
  return (
    <DesignGallery
        eyebrow="Shop"
        title="Mugs designs"
        description="Browse personalised mug designs by theme and occasion."
        backHref="/shop"
        items={mugProducts}
        productBasePath="/shop/mugs"
        showIntro={false}
    />
  )
}
