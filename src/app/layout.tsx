import "./globals.css";

import { Atkinson_Hyperlegible_Next, Lalezar } from "next/font/google";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Layout from "@/components/layouts/layout";
import { Analytics } from "@/components/libs/performance";
import { MetaTags } from "@/components/libs";
import { BASE_URL, META_TAGS } from "@/content";

const bodyFont = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  // Next has no metrics for this font yet, so name a similar system font.
  adjustFontFallback: false,
  fallback: ["Verdana", "sans-serif"],
});

// Lalezar comes from Persian film posters and covers Latin and Arabic script.
const displayFont = Lalezar({
  weight: "400",
  subsets: ["latin", "arabic"],
  variable: "--font-lalezar",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: META_TAGS.title,
    template: "%s | Ali Reza",
  },
  description: META_TAGS.description,
  authors: [{ name: "Ali Reza Rezayee", url: BASE_URL }],
  creator: "Ali Reza Rezayee",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: META_TAGS.title,
    description: META_TAGS.description,
    siteName: "Ali Reza Rezayee",
  },
  twitter: {
    card: "summary_large_image",
    title: META_TAGS.title,
    description: META_TAGS.twitter.description,
    creator: META_TAGS.twitter.creator,
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16090f",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="font-sans antialiased" id="top">
        <MetaTags />
        <Layout>{children}</Layout>
        <Analytics />
      </body>
    </html>
  );
}
