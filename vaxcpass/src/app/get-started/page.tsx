import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Get Started",
  description: "Begin your VaxCPass onboarding in minutes.",
};

export default function GetStartedPage() {
  return (
    <>
      <section className="bg-hero section">
        <Container>
          <h1 className="text-3xl sm:text-4xl font-semibold">Get Started</h1>
          <p className="mt-3 text-lg text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Create your account, add certificates, and be travel-ready.</p>
        </Container>
      </section>
      <section className="section">
        <Container className="grid md:grid-cols-3 gap-6">
          <div className="rounded-[var(--radius-lg)] border bg-white p-6 border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
            <div className="text-sm text-[var(--primary)]">Step 1</div>
            <h3 className="mt-1 font-medium">Create your account</h3>
            <p className="mt-2 text-sm text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Use your email and enable MFA for extra security.</p>
          </div>
          <div className="rounded-[var(--radius-lg)] border bg-white p-6 border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
            <div className="text-sm text-[var(--primary)]">Step 2</div>
            <h3 className="mt-1 font-medium">Add certificates</h3>
            <p className="mt-2 text-sm text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Scan QR codes or upload documents to import instantly.</p>
          </div>
          <div className="rounded-[var(--radius-lg)] border bg-white p-6 border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
            <div className="text-sm text-[var(--primary)]">Step 3</div>
            <h3 className="mt-1 font-medium">Plan and verify</h3>
            <p className="mt-2 text-sm text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Check destination requirements and export when needed.</p>
          </div>
        </Container>
      </section>
      <section className="section-sm">
        <Container className="flex items-center justify-center">
          <Link href="/pricing"><Button size="lg">Choose a Plan</Button></Link>
        </Container>
      </section>
    </>
  );
}