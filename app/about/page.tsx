import { InfoPageShell } from "@/components/info-page-shell"

export default function AboutPage() {
  return (
    <InfoPageShell
      title="Our story, wholesale & contact"
      intro="Neqshe is built around thoughtful personalisation, meaningful gifts, and small-batch craft. This page brings together the story behind the studio, wholesale enquiries, and the best way to reach us."
      backHref="/"
    >
      <section id="our-story" className="py-2">
        <h2 className="text-xl font-semibold text-foreground">Our story</h2>
        <p className="mt-3 text-muted-foreground">
          Neqshe began with a love of personal, handmade details and a belief that everyday items should feel special. Each piece is designed to carry a memory, a message, or a moment.
        </p>
      </section>

      <section id="wholesale" className="py-2">
        <h2 className="text-xl font-semibold text-foreground">Wholesale</h2>
        <p className="mt-3 text-muted-foreground">
          We welcome wholesale enquiries for gifting, retail, and event collections. Share your idea and we’ll talk through custom options, lead times, and pricing.
        </p>
      </section>

      <section id="contact" className="py-2">
        <h2 className="text-xl font-semibold text-foreground">Contact</h2>
        <p className="mt-3 text-muted-foreground">
          For product questions, custom requests, or wholesale conversations, get in touch and we’ll reply as soon as we can.
        </p>
      </section>
    </InfoPageShell>
  )
}
