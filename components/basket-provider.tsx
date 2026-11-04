"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

type BasketItem = {
  title: string
  theme: string
  imageSrc?: string
  price: number
  quantity: number
}

export type FavoriteItem = BasketItem & {
  slug: string
  href: string
  subtitle?: string
}

type BasketContextValue = {
  basketItems: BasketItem[]
  showBasket: boolean
  basketCount: number
  basketTotal: number
  addItem: (item: BasketItem) => void
  removeItem: (title: string) => void
  openBasket: () => void
  closeBasket: () => void
  favoriteItems: FavoriteItem[]
  favoriteCount: number
  toggleFavorite: (item: FavoriteItem) => void
  isFavorite: (slug: string) => boolean
}

const BasketContext = createContext<BasketContextValue | undefined>(undefined)

export function BasketProvider({ children }: { children: React.ReactNode }) {
  const [basketItems, setBasketItems] = useState<BasketItem[]>([])
  const [showBasket, setShowBasket] = useState(false)
  const [favoriteItems, setFavoriteItems] = useState<FavoriteItem[]>([])
  const [favoritesLoaded, setFavoritesLoaded] = useState(false)

  useEffect(() => {
    const storedFavorites = window.localStorage.getItem("neqshe-favourites")
    if (storedFavorites) {
      try {
        // Load persisted client state after mount to keep server and client renders consistent.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFavoriteItems(JSON.parse(storedFavorites) as FavoriteItem[])
      } catch {
        window.localStorage.removeItem("neqshe-favourites")
      }
    }
    setFavoritesLoaded(true)
  }, [])

  useEffect(() => {
    if (!favoritesLoaded) return
    window.localStorage.setItem("neqshe-favourites", JSON.stringify(favoriteItems))
  }, [favoriteItems, favoritesLoaded])

  const basketCount = useMemo(
    () => basketItems.reduce((sum, item) => sum + item.quantity, 0),
    [basketItems],
  )

  const basketTotal = useMemo(
    () => basketItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [basketItems],
  )

  const addItem = (item: BasketItem) => {
    setBasketItems((current) => {
      const existing = current.find((entry) => entry.title === item.title)
      if (existing) {
        return current.map((entry) =>
          entry.title === item.title ? { ...entry, quantity: entry.quantity + item.quantity } : entry,
        )
      }

      return [...current, item]
    })
    setShowBasket(true)
  }

  const toggleFavorite = (item: FavoriteItem) => {
    setFavoriteItems((current) =>
      current.some((entry) => entry.slug === item.slug)
        ? current.filter((entry) => entry.slug !== item.slug)
        : [...current, item],
    )
  }

  const isFavorite = (slug: string) => favoriteItems.some((item) => item.slug === slug)

  const removeItem = (title: string) => {
    setBasketItems((current) => current.filter((entry) => entry.title !== title))
  }

  const openBasket = () => setShowBasket(true)
  const closeBasket = () => setShowBasket(false)

  return (
    <BasketContext.Provider
      value={{
        basketItems,
        showBasket,
        basketCount,
        basketTotal,
        addItem,
        removeItem,
        openBasket,
        closeBasket,
        favoriteItems,
        favoriteCount: favoriteItems.length,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </BasketContext.Provider>
  )
}

export function useBasket() {
  const context = useContext(BasketContext)
  if (!context) {
    throw new Error("useBasket must be used inside a BasketProvider")
  }
  return context
}
