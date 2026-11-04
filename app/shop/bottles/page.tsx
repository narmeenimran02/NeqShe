import { DesignGallery } from "@/components/design-gallery"
import { bottleProducts } from "@/lib/shop-data"

export default function BottlesPage() {
  return (
    <DesignGallery
      eyebrow="Shop"
      title="Bottle designs"
      description="Browse personalised bottle designs for everyday use and thoughtful gifting."
      backHref="/shop"
      items={bottleProducts}
      productBasePath="/shop/bottles"
    />
  )
}
