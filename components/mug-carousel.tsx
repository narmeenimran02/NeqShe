"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { mugProducts } from "@/lib/shop-data"

export function MugCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % mugProducts.length)
    }, 2500) // Change slide every 2.5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlay])

  const handleMouseEnter = () => setIsAutoPlay(false)
  const handleMouseLeave = () => setIsAutoPlay(true)

  const currentProduct = mugProducts[currentIndex]

  return (
    <div className="w-full bg-gradient-to-b from-muted/30 to-transparent py-12 mb-12">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-5 lg:px-6">
        {/* Carousel Header */}
        <div className="text-center mb-8">
          <p className="text-sm font-medium text-muted-foreground mb-2">Featured Design</p>
          <h2 className="text-3xl font-bold tracking-tight mb-2">{currentProduct.title}</h2>
          <p className="text-muted-foreground mb-4">{currentProduct.subtitle}</p>
          <Link
            href={`/shop/mugs/${currentProduct.slug}`}
            className="inline-block bg-foreground text-background px-6 py-2 rounded-lg font-medium hover:bg-foreground/90 transition-colors"
          >
            Explore Design
          </Link>
        </div>

        {/* Main Carousel Container */}
        <div
          className="relative h-96 rounded-lg overflow-hidden bg-white shadow-lg"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Carousel Images */}
          <div className="relative w-full h-full">
            {mugProducts.map((product, index) => (
              <Link
                key={product.slug}
                href={`/shop/mugs/${product.slug}`}
                className={`absolute inset-0 transition-opacity duration-300 ease-in-out cursor-pointer hover:opacity-90 ${
                  index === currentIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                {product.imageSrc && (
                  <Image
                    src={product.imageSrc}
                    alt={product.title}
                    fill
                    className="object-cover"
                    priority={index === currentIndex}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Carousel Controls - Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {mugProducts.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index)
                  setIsAutoPlay(false)
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-white"
                    : "w-2 bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Product Info Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <Link
            href={`/shop/mugs/${currentProduct.slug}`}
            className="absolute bottom-4 left-4 right-4 group"
          >
            <div className="text-white">
              <p className="text-sm font-medium opacity-90 group-hover:opacity-100 transition-opacity">
                {currentProduct.subtitle}
              </p>
              <p className="text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                Click to explore →
              </p>
            </div>
          </Link>
        </div>

        {/* Bottom Controls */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{currentIndex + 1}</span> of{" "}
            <span className="font-semibold text-foreground">{mugProducts.length}</span>
          </div>

          {/* Quick Links to All Designs */}
          <div className="flex flex-wrap gap-2 justify-center">
            {mugProducts.map((product, index) => (
              <Link
                key={product.slug}
                href={`/shop/mugs/${product.slug}`}
                className={`text-xs font-medium px-3 py-1 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-foreground text-background"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {product.title.split(" ")[0]}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
