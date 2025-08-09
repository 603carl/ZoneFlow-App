import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "VaxCPass — Secure Vaccination Management for Modern Travel",
    template: "%s — VaxCPass",
  },
  description:
    "Store, verify, and manage your vaccination certificates with military-grade security. Plan trips, manage families, and export documents with ease.",
  applicationName: "VaxCPass",
  keywords: [
    "vaccination",
    "certificate",
    "travel",
    "verification",
    "family management",
  ],
  openGraph: {
    title: "VaxCPass — Secure Vaccination Management for Modern Travel",
    description:
      "Store, verify, and manage your vaccination certificates with military-grade security.",
    type: "website",
    url: "https://vaxcpass.com",
    siteName: "VaxCPass",
  },
  twitter: {
    card: "summary_large_image",
    title: "VaxCPass",
    description:
      "Store, verify, and manage your vaccination certificates with military-grade security.",
  },
};

export const viewport: Viewport = {
  themeColor: "#819A91",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
