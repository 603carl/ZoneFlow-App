import { Container } from "@/components/ui/container";

export function SocialProof() {
  return (
    <section className="section">
      <Container>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-[var(--radius-lg)] border bg-white p-6 border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
            <p className="text-3xl font-semibold">10,000+</p>
            <p className="mt-1 text-sm text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Users trust VaxCPass</p>
          </div>
          <div className="rounded-[var(--radius-lg)] border bg-white p-6 border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
            <p className="text-xl font-medium">ISO 27001</p>
            <p className="mt-1 text-sm text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Certified security practices</p>
          </div>
          <div className="rounded-[var(--radius-lg)] border bg-white p-6 border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
            <p className="text-xl font-medium">GDPR</p>
            <p className="mt-1 text-sm text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Compliant and privacy-first</p>
          </div>
        </div>
      </Container>
    </section>
  );
}