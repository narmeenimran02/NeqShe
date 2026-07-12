import { InfoPageShell } from "@/components/info-page-shell"

export default function CareGuidePage() {
  return (
    <InfoPageShell
      title="Care guide"
      intro="A little care goes a long way in keeping your personalised piece looking beautiful for years to come."
      backHref="/"
    >
      <section className="py-2">
        <h2 className="text-xl font-semibold text-foreground">General care</h2>
        <p className="mt-3 text-muted-foreground">
          Hand wash where possible and avoid abrasive cleaners to protect the finish. Let items dry fully before storing.
        </p>
      </section>

      <section className="py-2">
        <h2 className="text-xl font-semibold text-foreground">Best practice</h2>
        <p className="mt-3 text-muted-foreground">
          Keep designs out of prolonged direct heat and avoid harsh scrubbing so the print remains crisp and vibrant.
        </p>
      </section>
    </InfoPageShell>
  )
}
