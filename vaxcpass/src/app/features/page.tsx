import type { Metadata } from "next";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Features",
  description: "Explore VaxCPass capabilities for certificates, travel planning, verification, family management, and security.",
};

function Section({ title, items }: { title: string; items: { title: string; description: string }[] }) {
  return (
    <section className="section">
      <Container>
        <h2 className="text-2xl sm:text-3xl font-semibold">{title}</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it) => (
            <div key={it.title} className="rounded-[var(--radius-lg)] border bg-white p-5 border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
              <h3 className="font-medium">{it.title}</h3>
              <p className="mt-2 text-sm text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">{it.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function FeaturesPage() {
  return (
    <>
      <section className="bg-hero section">
        <Container>
          <h1 className="text-3xl sm:text-4xl font-semibold">Features</h1>
          <p className="mt-3 text-lg text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">All the tools you need for secure vaccination management.</p>
        </Container>
      </section>

      <Section
        title="Certificate Management"
        items={[
          { title: "Secure Storage", description: "Military-grade encryption" },
          { title: "QR Code Scanning", description: "Instant certificate import" },
          { title: "Expiration Tracking", description: "Automatic alerts" },
          { title: "Digital Signatures", description: "Tamper-proof verification" },
          { title: "Multiple Formats", description: "Support for all major certificate types" },
        ]}
      />

      <Section
        title="Travel Planning"
        items={[
          { title: "Destination Requirements", description: "Real-time country-specific information" },
          { title: "Vaccination Alerts", description: "Missing vaccine notifications" },
          { title: "Trip Management", description: "Organize multiple trips" },
          { title: "Health Advisories", description: "Latest travel health information" },
          { title: "Export Capabilities", description: "Generate travel health reports" },
        ]}
      />

      <Section
        title="Verification System"
        items={[
          { title: "Professional Scanner", description: "For healthcare professionals" },
          { title: "Real-time Validation", description: "Instant certificate verification" },
          { title: "Audit Trail", description: "Complete verification history" },
          { title: "QR Code Generation", description: "Create verifiable certificates" },
          { title: "Bulk Verification", description: "Process multiple certificates" },
        ]}
      />

      <Section
        title="Family Management"
        items={[
          { title: "Multi-member Support", description: "Up to unlimited family members" },
          { title: "Individual Profiles", description: "Separate health records" },
          { title: "Shared Access", description: "Controlled family sharing" },
          { title: "Age-appropriate Features", description: "Child-specific functionality" },
        ]}
      />

      <Section
        title="Security & Privacy"
        items={[
          { title: "End-to-end Encryption", description: "All data encrypted" },
          { title: "Row-level Security", description: "User data isolation" },
          { title: "Audit Logging", description: "Complete activity tracking" },
          { title: "GDPR Compliance", description: "Full privacy protection" },
          { title: "No Biometric Data", description: "Password and MFA only" },
        ]}
      />
    </>
  );
}