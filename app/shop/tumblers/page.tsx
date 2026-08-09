import { DesignGallery } from "@/components/design-gallery"
import { tumblerProducts } from "@/lib/shop-data"

export default function TumblersPage() {
  return (
    <DesignGallery
      eyebrow="Shop"
      title="Tumblers designs"
      description="Browse personalised tumbler designs by theme and occasion."
      backHref="/shop"
      items={tumblerProducts}
      productBasePath="/shop/tumblers"
      showIntro={false}
    />
  )
}
