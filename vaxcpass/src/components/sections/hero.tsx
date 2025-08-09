import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="bg-hero section">
      <Container className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
            Secure Vaccination Management for Modern Travel
          </h1>
          <p className="mt-4 text-lg text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">
            Store, verify, and manage your vaccination certificates with military-grade security.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <Link href="/get-started"><Button size="lg">Get Started</Button></Link>
            <a href="#features" className="text-[var(--primary)] underline-offset-4 hover:underline">Learn More</a>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-6 text-sm">
            <div>
              <p className="font-semibold">10,000+</p>
              <p className="text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Users trust us</p>
            </div>
            <div>
              <p className="font-semibold">ISO 27001</p>
              <p className="text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Security standard</p>
            </div>
            <div>
              <p className="font-semibold">GDPR</p>
              <p className="text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">Compliant</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] w-full rounded-[var(--radius-lg)] bg-white border border-[color-mix(in oklab,var(--foreground) 10%, transparent)]" />
        </div>
      </Container>
    </section>
  );
}