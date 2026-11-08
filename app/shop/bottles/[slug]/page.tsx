import { SiteFooter } from "@/components/site-footer"
import { ProductDetailView } from "@/components/product-detail-view"
import { bottleProducts } from "@/lib/shop-data"

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return bottleProducts.map((product) => ({ slug: product.slug }))
}

export default async function BottleProductPage({ params }: Props) {
  const { slug } = await params
  const product = bottleProducts.find((item) => item.slug === slug)

  if (!product) {
    return <p className="mx-auto min-h-dvh max-w-screen-2xl px-4 py-16 text-sm text-muted-foreground sm:px-5 lg:px-6">Product not found.</p>
  }

  return (
    <>
      <ProductDetailView product={product} backHref="/shop/bottles" backLabel="← Back to bottles" />
      <SiteFooter />
    </>
  )
}
