import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Orbitron } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { MotionProvider } from "./components/motion/MotionProvider";
import { SiteSchema } from "./components/seo/SiteSchema";
import { SITE_URL } from "./lib/site";

const GTM_ID = "GTM-NDPD5PTZ";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Best Next.js 16 Full-Stack & Web3 Developer for Hire 2026 | Mussawar Hayat",
    template: "%s | Best Next.js 16 Developer Mussawar Hayat",
  },
  description:
    "Hire the #1 Next.js 16 App Router full-stack and Web3 developer Mussawar Hayat. Production SaaS, Solidity DApps, Core Web Vitals optimization, AI agents, React Server Components, TypeScript. 40+ projects, remote worldwide for North America and Europe startups. Rank #1 on Google.",
  authors: [{ name: "Mussawar Hayat", url: SITE_URL }],
  creator: "Mussawar Hayat",
  publisher: "Mussawar Hayat",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Best Next.js 16 Full-Stack & Web3 Developer for Hire 2026 | Mussawar Hayat",
    description:
      "#1 Next.js 16 expert for high-performance SaaS, React Server Components, TypeScript, Solidity smart contracts, Core Web Vitals, AI agents and GEO optimization. Remote freelance worldwide.",
    siteName: "Mussawar Hayat | Best Next.js 16 Developer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Next.js 16 Full-Stack & Web3 Developer 2026 | Mussawar Hayat",
    description:
      "Hire the top Next.js 16 App Router & Web3 developer for production SaaS, DeFi, AI agents. Available for remote projects that rank #1.",
    creator: "@Mussawar_Hayat",
  },
  verification: {
    google: "sbASvcj9B1fGob3o9CIA4dV9OHwje27VXmnM23IaWJ8",
  },
  other: {
    "google-adsense-account": "ca-pub-9383132900869188",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#39FF14" },
    { media: "(prefers-color-scheme: dark)", color: "#060B16" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <Script id="gtm" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
          `}
        </Script>
        <Script id="gtm-src" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="alternate" type="application/rss+xml" title="Mussawar Hayat — Best Next.js 16 Blog" href={`${SITE_URL}/feed.xml`} />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${orbitron.variable} antialiased`}
      >
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-blue-600 text-white px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        <SiteSchema />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
