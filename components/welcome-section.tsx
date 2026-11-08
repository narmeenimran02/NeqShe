export function WelcomeSection() {
  return (
    <section id="welcome" className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-5 lg:px-6 lg:py-20">
      <div className="mb-8 max-w-2xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
          Welcome
        </p>
        <h2 className="font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">
          Make everyday moments meaningful.
        </h2>
      </div>

      <div className="grid gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12 lg:p-10">
        <p className="font-heading text-2xl leading-snug text-primary sm:text-3xl">
          NeqShe is where your memories become keepsakes.
        </p>
        <p className="text-base leading-relaxed text-muted-foreground">
          Inspired by the Persian and Urdu word &quot;Naqsh&quot;—a mark or imprint—we create
          personalised bottles, mugs, and gifts with care. Add a name, photo, or message to
          make something thoughtful, personal, and made to be treasured.
        </p>
      </div>
    </section>
  )
}