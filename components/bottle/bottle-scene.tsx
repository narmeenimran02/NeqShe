"use client"

import Image from "next/image"

export function BottleScene() {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden">
      <Image
        src="/NeqShe/products/tote mockup.jpg"
        alt="Personalised bottle design"
        width={1200}
        height={1800}
        priority
        className="h-full w-full object-contain"
      />
    </div>
  )
}

export default BottleScene
