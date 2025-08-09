import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "VaxCPass - Secure Vaccination Management for Modern Travel",
    template: "%s | VaxCPass"
  },
  description: "Store, verify, and manage your vaccination certificates with military-grade security. The trusted solution for modern travelers and healthcare professionals.",
  keywords: ["vaccination", "travel", "health certificates", "digital vaccine passport", "security", "verification"],
  authors: [{ name: "VaxCPass" }],
  creator: "VaxCPass",
  publisher: "VaxCPass",
  metadataBase: new URL('https://vaxcpass.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://vaxcpass.com',
    siteName: 'VaxCPass',
    title: 'VaxCPass - Secure Vaccination Management for Modern Travel',
    description: 'Store, verify, and manage your vaccination certificates with military-grade security.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'VaxCPass - Secure Vaccination Management',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VaxCPass - Secure Vaccination Management for Modern Travel',
    description: 'Store, verify, and manage your vaccination certificates with military-grade security.',
    images: ['/twitter-image.jpg'],
    creator: '@vaxcpass',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#819A91" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="font-sans antialiased">
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow pt-16 lg:pt-20">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
