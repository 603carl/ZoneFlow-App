"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-[rgba(255,255,255,0.7)] backdrop-blur-md border-b border-[color-mix(in oklab,var(--foreground) 10%, transparent)]">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="a-reset flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-[var(--primary)]" aria-hidden />
          <span className="font-semibold tracking-tight">VaxCPass</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm hover:text-[var(--primary)] transition-colors",
                pathname === item.href && "text-[var(--primary)]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/get-started">
            <Button size="md">Get Started</Button>
          </Link>
        </div>
      </Container>
    </header>
  );
}