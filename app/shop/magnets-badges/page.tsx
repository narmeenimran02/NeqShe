import { DesignGallery } from "@/components/design-gallery"
import { magnetProducts } from "@/lib/shop-data"

export default function MagnetsBadgesPage() {
  return (
    <DesignGallery
      eyebrow="Shop"
      title="Magnets & badges"
      description="Browse small personalised keepsakes made for gifts, bags, lockers, and everyday memories."
      backHref="/shop"
      items={magnetProducts}
      productBasePath="/shop/magnets-badges"
    />
  )
}
