import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "KINETRA ENERGY SOLUTIONS LIMITED — Powering Communities. Creating Opportunities.",
    template: "%s | KINETRA ENERGY SOLUTIONS LIMITED",
  },
  description:
    "KINETRA ENERGY SOLUTIONS LIMITED is building an integrated renewable energy ecosystem for underserved communities and rural businesses across Nigeria — combining solar mini-grids, battery storage, productive agriculture hubs, and smart energy management.",
  icons: {
    icon: "/brand/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="min-w-0 flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
