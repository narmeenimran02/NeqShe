const STEPS = [
  {
    n: "01",
    title: "Pick your product",
    body: "Choose a bottle, tumbler, or mug to make your own or give as a thoughtful gift.",
  },
  {
    n: "02",
    title: "Make it yours",
    body: "Choose a design and make it personal with a name, photo, or message.",
  },
  {
    n: "03",
    title: "We press it by hand",
    body: "We carefully press your design onto your chosen piece so it becomes part of the finish, not a sticker.",
  },
  {
    n: "04",
    title: "Delivered to your door",
    body: "We carefully pack your finished piece and send it straight to your door.",
  },
]

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-screen-2xl px-4 pt-12 pb-20 sm:px-5 sm:pt-14 lg:px-6 lg:pt-20 lg:pb-28">
      <div className="mb-10 max-w-2xl sm:mb-12">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground/70">
          The process
        </p>
        <h2 className="text-balance font-heading text-4xl font-medium leading-tight text-foreground sm:text-5xl">
          From your idea to a keepsake, in four simple steps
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
