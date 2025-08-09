import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Transparent pricing for individuals, families, and professionals.",
};

function PlanCard({
  title,
  price,
  yearly,
  features,
  featured,
}: {
  title: string;
  price: string;
  yearly: string;
  features: string[];
  featured?: boolean;
}) {
  return (
    <div
      className={
        "rounded-[var(--radius-lg)] p-6 border bg-white " +
        (featured
          ? "bg-[var(--primary)] text-white border-transparent"
          : "border-[color-mix(in oklab,var(--foreground) 10%, transparent)]")
      }
    >
      <h3 className="text-xl font-semibold">{title}</h3>
      <div className="mt-3">
        <div className="text-3xl font-semibold">{price}<span className="text-base font-normal">/mo</span></div>
        <div className={featured ? "opacity-90" : "text-[color-mix(in oklab,var(--foreground) 80%, transparent)]"}>{yearly}</div>
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {features.map((f) => (
          <li key={f} className={featured ? "opacity-95" : "text-[color-mix(in oklab,var(--foreground) 85%, transparent)]"}>• {f}</li>
        ))}
      </ul>
      <div className="mt-6">
        <Button variant={featured ? "outline" : "primary"} className={featured ? "bg-white text-[var(--primary)]" : ""}>
          Choose {title}
        </Button>
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <section className="bg-hero section">
        <Container>
          <h1 className="text-3xl sm:text-4xl font-semibold">Pricing</h1>
          <p className="mt-3 text-lg text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Clear plans built for every journey.</p>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            <PlanCard
              title="Individual"
              price="$45.99"
              yearly="$500/year (save $40)"
              features={["Up to 50 certificates", "Basic travel planning", "Standard export formats", "Email support", "Mobile app access", "Best for solo travelers and professionals"]}
            />
            <PlanCard
              title="Family"
              price="$99"
              yearly="$1120/year (save $40)"
              features={["Up to 5 family members", "Advanced travel planning", "Priority support", "Family health dashboard", "All Individual features", "Best for families and small groups"]}
              featured
            />
            <PlanCard
              title="Premium"
              price="$149"
              yearly="Contact us for annual pricing"
              features={["Unlimited members", "Verification badge", "Professional scanning tools", "Advanced analytics", "Dedicated support", "All Family features", "Best for healthcare professionals and large families"]}
            />
          </div>
        </Container>
      </section>
    </>
  );
}