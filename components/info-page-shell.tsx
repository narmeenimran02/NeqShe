import Link from "next/link"
import type { ReactNode } from "react"

type InfoPageShellProps = {
  title: string
  intro: string
  children: ReactNode
  backHref?: string
}

export function InfoPageShell({ title, intro, children, backHref = "/" }: InfoPageShellProps) {
  return (
    <div className="min-h-dvh bg-background">
      <main className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-5 lg:px-6 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <Link href={backHref} className="inline-flex text-sm font-medium text-primary hover:underline">
            ← Back home
          </Link>

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Neqshe</p>
            <h1 className="mt-3 font-heading text-4xl font-medium text-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
            <div className="mt-10 space-y-6">{children}</div>
          </div>
        </div>
      </main>
    </div>
  )
}
