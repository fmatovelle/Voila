import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VOILÀ Concept Store | Curated Design & Crafted Lifestyle",
  description: "Discover unique design pieces, artisan crafts, and curated lifestyle products at VOILÀ Concept Store in Barcelona, Spain.",
  keywords: ["concept store", "design", "Barcelona", "artisan", "craftsmanship", "lifestyle"],
  authors: [{ name: "VOILÀ Concept Store" }],
  openGraph: {
    title: "VOILÀ Concept Store",
    description: "Curated Design. Crafted Lifestyle.",
    url: "https://voilaconcept.com",
    siteName: "VOILÀ Concept Store",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VOILÀ Concept Store",
    description: "Curated Design. Crafted Lifestyle.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
