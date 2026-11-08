import { SiteFooter } from "@/components/site-footer"
import { ProductDetailView } from "@/components/product-detail-view"
import { tumblerProducts } from "@/lib/shop-data"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return tumblerProducts.map((product) => ({ slug: product.slug }))
}

export default async function TumblerProductPage({ params }: Props) {
  const { slug } = await params
  const product = tumblerProducts.find((item) => item.slug === slug)

  if (!product) {
    return (
      <div className="min-h-dvh bg-background">
        <main className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-5 lg:px-6 lg:py-24">
          <p className="text-sm text-muted-foreground">Product not found.</p>
        </main>
      </div>
    )
  }

  return (
    <>
      <ProductDetailView product={product} backHref="/shop/tumblers" backLabel="← Back to tumblers" />
      <SiteFooter />
    </>
  )
}
