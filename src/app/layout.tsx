import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://bileksa.com"),
  title: {
    default: "BILEKSA — 24/7 AI Voice Agents for Business Calls",
    template: "%s | BILEKSA",
  },
  description:
    "Your business never misses a call. BILEKSA builds intelligent 24/7 AI voice agents that answer incoming calls, speak naturally, handle enquiries, qualify leads, and book appointments.",
  openGraph: {
    title: "BILEKSA — Your Business Never Misses a Call",
    description:
      "Meet your 24/7 AI Voice Agent. Natural spoken conversations, enquiry handling, lead qualification, and appointment booking around the clock.",
    type: "website",
    siteName: "BILEKSA",
    images: [
      {
        url: "/images/hero-frame-3.jpg",
        width: 1408,
        height: 768,
        alt: "BILEKSA 24/7 AI Voice Agent executive experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BILEKSA — Your Business Never Misses a Call",
    description:
      "Specialist AI Voice Agent agency building 24/7 voice agents that answer business calls naturally.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen text-slate-50 antialiased selection:bg-amber-200 selection:text-slate-950">
        <div aria-hidden="true" className="marble-gold-fixed-canvas" />
        <Navbar />
        <main className="pt-18">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
