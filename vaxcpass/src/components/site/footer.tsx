import Link from "next/link";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-[color-mix(in oklab,var(--foreground) 10%, transparent)] bg-[var(--muted)]/40">
      <Container>
        <div className="py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-[var(--primary)]" aria-hidden />
              <span className="font-semibold">VaxCPass</span>
            </div>
            <p className="mt-3 text-sm text-[color-mix(in oklab,var(--foreground) 80%, transparent)]">
              Secure vaccination management for modern travel.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/features" className="hover:underline">Features</Link></li>
              <li><Link href="/pricing" className="hover:underline">Pricing</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:underline">Privacy</Link></li>
              <li><Link href="#" className="hover:underline">Terms</Link></li>
              <li><Link href="#" className="hover:underline">Security</Link></li>
            </ul>
          </div>
        </div>
        <div className="py-6 border-t border-[color-mix(in oklab,var(--foreground) 10%, transparent)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[color-mix(in oklab,var(--foreground) 75%, transparent)]">© {new Date().getFullYear()} VaxCPass. All rights reserved.</p>
          <div className="flex gap-4 text-sm">
            <Link href="#" className="hover:underline">Twitter</Link>
            <Link href="#" className="hover:underline">LinkedIn</Link>
            <Link href="#" className="hover:underline">YouTube</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}