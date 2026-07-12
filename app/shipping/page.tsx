import { InfoPageShell } from "@/components/info-page-shell"

export default function ShippingPage() {
  return (
    <InfoPageShell
      title="Shipping"
      intro="We aim to make every order feel as thoughtful as the gift itself. Here’s what to expect when your personalised piece heads your way."
      backHref="/"
    >
      <section className="py-2">
        <h2 className="text-xl font-semibold text-foreground">Processing time</h2>
        <p className="mt-3 text-muted-foreground">
          Most orders are prepared and dispatched within 3–5 working days, depending on the item and personalisation details.
        </p>
      </section>

      <section className="py-2">
        <h2 className="text-xl font-semibold text-foreground">Delivery options</h2>
        <p className="mt-3 text-muted-foreground">
          Standard delivery is available for UK orders, with tracked options for faster arrival. We’ll share dispatch updates by email where possible.
        </p>
      </section>

      <section className="py-2">
        <h2 className="text-xl font-semibold text-foreground">Need help?</h2>
        <p className="mt-3 text-muted-foreground">
          If your order hasn’t arrived as expected, get in touch and we’ll help track it down.
        </p>
      </section>
    </InfoPageShell>
  )
}
