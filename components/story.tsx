export function Story() {
  return (
    <section id="story" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-border">
          <video
            src="/NeqShe/story-workshop.mp4"
            autoPlay
            loop
            muted
            className="h-full w-full scale-y-100 object-cover"
          />
        </div>

        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
            Our story
          </p>
          <h2 className="text-balance font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">
            Your product - your idea, the way it should be.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Neqshe makes sure each and every product of yours is personalised and sublimated to perfection. We press every product ourselves — no
            shortcuts. Just careful work and designs we'd be proud to carry.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Sublimation lets us fuse your design right into the surface, so it
            won&apos;t peel or fade. The result is modern and durable, but it
            still feels handmade — because it is.
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              { k: "0", v: "Bottles pressed" },
              { k: "100%", v: "Made to order" },
              { k: "∞", v: "ideas" },
            ].map((stat) => (
              <div key={stat.v}>
                <dt className="font-heading text-3xl font-medium text-primary">
                  {stat.k}
                </dt>
                <dd className="mt-1 text-sm text-muted-foreground">{stat.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
