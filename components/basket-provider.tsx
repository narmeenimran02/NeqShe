"use client"

import { createContext, useContext, useMemo, useState } from "react"

type BasketItem = {
  title: string
  theme: string
  imageSrc?: string
  price: number
  quantity: number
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
}

const BasketContext = createContext<BasketContextValue | undefined>(undefined)

export function BasketProvider({ children }: { children: React.ReactNode }) {
  const [basketItems, setBasketItems] = useState<BasketItem[]>([])
  const [showBasket, setShowBasket] = useState(false)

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
