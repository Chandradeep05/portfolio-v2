import type { Metadata } from "next";
import {
  Bebas_Neue,
  Caveat,
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { Navbar } from "@/components/chrome/Navbar";
import { getConfiguredSiteUrl, getMetadataBaseUrl } from "@/lib/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const configuredSiteUrl = getConfiguredSiteUrl();

export const metadata: Metadata = {
  metadataBase: getMetadataBaseUrl(),
  title: "Portfolio — Chandradeep Saxena | Full-Stack & AI Systems Engineer",
  description:
    "Portfolio of Chandradeep Saxena — building verifiable AI runtimes, financial intelligence platforms, and concurrency-safe backend systems.",
  ...(configuredSiteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    title: "Portfolio — Chandradeep Saxena",
    description:
      "Full-stack and AI systems engineer building verifiable AI runtimes, financial intelligence platforms, and concurrency-safe backend systems.",
    type: "website",
    siteName: "Portfolio — Chandradeep Saxena",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio — Chandradeep Saxena",
    description:
      "Building verifiable AI runtimes, financial intelligence platforms, and concurrency-safe backend systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = [
    plusJakartaSans.variable,
    spaceGrotesk.variable,
    instrumentSerif.variable,
    jetBrainsMono.variable,
    bebasNeue.variable,
    caveat.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-screen antialiased selection:bg-[var(--accent-mint)] selection:text-[var(--ink-dark)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <Navbar />
          <div id="main-content">{children}</div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
