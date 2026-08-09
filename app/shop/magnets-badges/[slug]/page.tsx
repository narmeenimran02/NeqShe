import { SiteFooter } from "@/components/site-footer"
import { ProductDetailView } from "@/components/product-detail-view"
import { magnetProducts } from "@/lib/shop-data"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return magnetProducts.map((product) => ({ slug: product.slug }))
}

export default async function MagnetProductPage({ params }: Props) {
  const { slug } = await params
  const product = magnetProducts.find((item) => item.slug === slug)

  if (!product) {
    return <p className="mx-auto min-h-dvh max-w-6xl px-4 py-16 text-sm text-muted-foreground">Product not found.</p>
  }

  return (
    <>
      <ProductDetailView product={product} backHref="/shop/magnets-badges" backLabel="← Back to magnets & badges" />
      <SiteFooter />
    </>
  )
}