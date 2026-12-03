import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { consentInitScript } from "@/lib/consentScript";
import { createMetadata } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-tight",
  display: "swap",
});

export const metadata: Metadata = createMetadata({
  title: "Online-Marketing-Agentur Duisburg | 5,0 ★ bei Google | Kestler Connect",
  description:
    "Online-Marketing-Agentur aus Duisburg: Social Media, Google Ads, Meta Ads, SEO & Webseiten für KMU im Ruhrgebiet & am Niederrhein. 5,0 von 5 Sternen bei Google. Kostenloses Strategiegespräch.",
  path: "/",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1a2332",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <head>
        {/* Consent Mode v2: Default "denied" synchron im <head>, garantiert VOR dem GTM-Loader. */}
        <script dangerouslySetInnerHTML={{ __html: consentInitScript }} />
      </head>
      <body className={`${inter.variable} ${interTight.variable} font-sans`}>{children}</body>
    </html>
  );
}
