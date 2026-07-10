"use client"

import { useState } from "react"
import { TumblerGlbViewer } from "@/components/tumbler-glb-viewer"

const themes = [
  {
    name: "Fathers Day",
    title: "Father's Day Tumbler",
  },
  {
    name: "Teachers",
    title: "Teacher Gift Tumbler",
  },
  {
    name: "Mothers",
    title: "Mum's Keepsake Tumbler",
  },
  {
    name: "Family",
    title: "Family Tumbler",
  },
  {
    name: "Occasions",
    title: "Birthday Tumbler",
  },
]

export default function TumblersPage() {
  const [activeTheme, setActiveTheme] = useState(themes[0])
  const [cameraDistance, setCameraDistance] = useState(2.6)

  const zoomIn = () => setCameraDistance((distance) => Math.max(1.4, distance - 0.2))
  const zoomOut = () => setCameraDistance((distance) => Math.min(5.0, distance + 0.2))

  return (
    <div className="min-h-dvh bg-background">
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
              Shop
            </p>
            <h1 className="mt-3 font-heading text-4xl font-medium text-foreground sm:text-5xl">
              Tumblers
            </h1>
          </div>
          <a
            href="/shop"
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            ← Back to collections
          </a>
        </div>

        <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <aside className="rounded-[32px] border border-border bg-card p-6 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
              Themes
            </p>
            <div className="mt-6 space-y-3">
              {themes.map((theme) => {
                const isActive = theme.name === activeTheme.name
                return (
                  <button
                    key={theme.name}
                    type="button"
                    onClick={() => setActiveTheme(theme)}
                    className={`w-full rounded-3xl border px-5 py-5 text-left transition-all duration-200 ${
                      isActive
                        ? "border-primary bg-primary/10 text-foreground shadow-sm"
                        : "border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground"
                    }`}
                  >
                    <p className="text-sm font-semibold">{theme.title}</p>
                  </button>
                )
              })}
            </div>
          </aside>

          <section className="space-y-4">
            <div className="overflow-hidden rounded-[32px] border border-border bg-background shadow-sm">
              <div className="h-[560px] min-h-[420px]">
                <TumblerGlbViewer cameraDistance={cameraDistance} />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[32px] border border-border bg-card p-4 text-sm text-muted-foreground">
              <div className="font-medium text-foreground">Preview controls</div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={zoomOut}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition hover:border-primary hover:text-primary"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={zoomIn}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition hover:border-primary hover:text-primary"
                >
                  +
                </button>
                <span className="rounded-full bg-secondary/70 px-3 py-2 text-xs font-medium text-foreground">
                  Distance {cameraDistance.toFixed(1)}
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
