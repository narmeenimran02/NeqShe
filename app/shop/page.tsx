import { ShopCatalog } from "@/components/shop-catalog"
import { ShopSearchResults } from "@/components/shop-search-results"

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q } = await searchParams

  if (q?.trim()) {
    return <ShopSearchResults query={q.trim()} />
  }

  return <ShopCatalog />
}
