import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach support, sales, or technical help.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-hero section">
        <Container>
          <h1 className="text-3xl sm:text-4xl font-semibold">Contact</h1>
          <p className="mt-3 text-lg text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">We typically respond within 24 hours.</p>
        </Container>
      </section>
      <section className="section">
        <Container className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <ContactForm />
          </div>
          <aside className="space-y-4">
            <div className="rounded-[var(--radius-lg)] border bg-white p-5 border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
              <h3 className="font-medium">Contact Information</h3>
              <ul className="mt-2 text-sm space-y-1 text-[color-mix(in oklab,var(--foreground) 85%, transparent)]">
                <li>Email: support@vaxcpass.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Hours: Monday–Friday, 9 AM–6 PM EST</li>
                <li>Response: Within 24 hours</li>
              </ul>
            </div>
            <div className="rounded-[var(--radius-lg)] border bg-white p-5 border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
              <h3 className="font-medium">FAQ</h3>
              <ul className="mt-2 text-sm space-y-2 text-[color-mix(in oklab,var(--foreground) 85%, transparent)]">
                <li><strong>Technical</strong>: App issues and bugs</li>
                <li><strong>Billing</strong>: Subscriptions and refunds</li>
                <li><strong>Features</strong>: Product suggestions</li>
              </ul>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}