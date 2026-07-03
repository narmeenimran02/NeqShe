const STEPS = [
  {
    n: "01",
    title: "Pick your product",
    body: "Choose your size and finish — matte black, sage, or cream. Each one is built to keep drinks cold for hours.",
  },
  {
    n: "02",
    title: "Make it yours",
    body: "Add a name, a date, your own artwork, or pick from our hand-drawn designs. Preview it before you commit.",
  },
  {
    n: "03",
    title: "We press it by hand",
    body: "Your design is sublimated into the surface — never a sticker. Heat-pressed in small batches in our supervision.",
  },
  {
    n: "04",
    title: "Delivered to your door",
    body: "Carefully packed and shipped. A bottle that lasts, made just for you (or someone you love).",
  },
]

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mb-14 max-w-2xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
          The process
        </p>
        <h2 className="text-balance font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">
          From idea to bottle, in four perfected steps
        </h2>
      </div>

      <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <li
            key={step.n}
            className="flex flex-col gap-4 bg-card p-8 transition-colors hover:bg-secondary/50"
          >
            <span className="font-heading text-3xl font-medium text-primary">
              {step.n}
            </span>
            <h3 className="font-heading text-2xl font-medium text-foreground">
              {step.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
