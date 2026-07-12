import { InfoPageShell } from "@/components/info-page-shell"

export default function ReturnsPage() {
  return (
    <InfoPageShell
      title="Returns"
      intro="We want you to feel confident with your order. If something isn’t quite right, we’re here to help with the return process."
      backHref="/"
    >
      <section className="py-2">
        <h2 className="text-xl font-semibold text-foreground">Returns policy</h2>
        <p className="mt-3 text-muted-foreground">
          Custom and personalised items may be non-returnable unless they arrive damaged or incorrect. Please contact us as soon as possible if that happens.
        </p>
      </section>

      <section className="py-2">
        <h2 className="text-xl font-semibold text-foreground">How to request a return</h2>
        <p className="mt-3 text-muted-foreground">
          Send us a message with your order number and a brief description of the issue. We’ll guide you through the next steps.
        </p>
      </section>
    </InfoPageShell>
  )
}
