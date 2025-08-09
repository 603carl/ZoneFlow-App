import { Container } from "@/components/ui/container";

interface FeatureItem {
  title: string;
  description: string;
}

function FeatureCard({ title, description }: FeatureItem) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-[color-mix(in oklab,var(--foreground) 10%, transparent)] bg-white p-5">
      <h3 className="font-medium">{title}</h3>
      <p className="mt-2 text-sm text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">{description}</p>
    </div>
  );
}

export function KeyFeatures() {
  const features: FeatureItem[] = [
    { title: "Certificate Management", description: "Secure storage with encryption" },
    { title: "Travel Planning", description: "Automatic requirement checking" },
    { title: "Verification System", description: "Professional-grade scanning" },
    { title: "Family Management", description: "Multi-member support" },
    { title: "Export Capabilities", description: "Multiple format support" },
  ];

  return (
    <section id="features" className="section bg-[var(--muted)]/40">
      <Container>
        <h2 className="text-2xl sm:text-3xl font-semibold">Key Features</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HowItWorks() {
  const steps: FeatureItem[] = [
    { title: "Upload", description: "Scan or upload certificates" },
    { title: "Verify", description: "Automatic validation and verification" },
    { title: "Travel", description: "Get real-time requirement updates" },
    { title: "Export", description: "Share when needed" },
  ];

  return (
    <section className="section">
      <Container>
        <h2 className="text-2xl sm:text-3xl font-semibold">How it works</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <div key={s.title} className="rounded-[var(--radius-lg)] border bg-white p-5 border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
              <div className="text-sm text-[var(--primary)]">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-2 font-medium">{s.title}</h3>
              <p className="mt-1 text-sm text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">{s.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}