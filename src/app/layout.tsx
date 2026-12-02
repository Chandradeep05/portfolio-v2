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
import { PaletteProvider } from "@/components/chrome/PaletteProvider";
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

/**
 * Early synchronous theme boot script preventing FOUC across reloads/routes.
 * Defaults to `warm-editorial` on every fresh browser session (`sessionStorage`).
 */
const PALETTE_BOOT_SCRIPT = `(function(){var d="warm-editorial";try{var p=new URLSearchParams(window.location.search).get("palette");if(p==="warm-editorial"||p==="obsidian-mint"||p==="aubergine-pearl"){document.documentElement.dataset.palette=p;try{window.sessionStorage.setItem("portfolio_theme_palette",p);}catch(e){}return;}var s=window.sessionStorage.getItem("portfolio_theme_palette");if(s==="warm-editorial"||s==="obsidian-mint"||s==="aubergine-pearl"){document.documentElement.dataset.palette=s;return;}}catch(e){}document.documentElement.dataset.palette=d;})();`;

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
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PALETTE_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent-mint)] selection:text-[var(--ink-dark)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <PaletteProvider>
          <SmoothScrollProvider>
            <Navbar />
            <div id="main-content">{children}</div>
          </SmoothScrollProvider>
        </PaletteProvider>
      </body>
    </html>
  );
}
