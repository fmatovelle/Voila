import type { Metadata } from "next";
import { Red_Hat_Display } from "next/font/google";
import "./globals.css";

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://voilaconcept.com"),
  title: "VOILÀ Concept Store | Because your dog deserve the best!",
  description: "Discover unique dog products, artisan treats, and exclusive experiences at VOILÀ Concept Store in Barcelona. Home of the famous Doggyccino™ and premium pet accessories.",
  keywords: ["concept store", "dogs", "Barcelona", "pet products", "dog bakery", "Doggyccino", "dog accessories", "pet store"],
  authors: [{ name: "VOILÀ Concept Store" }],
  openGraph: {
    title: "VOILÀ Concept Store | Because your dog deserve the best!",
    description: "Premium dog products and experiences in Barcelona",
    url: "https://voilaconcept.com",
    siteName: "VOILÀ Concept Store",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VOILÀ Concept Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VOILÀ Concept Store",
    description: "Because your dog deserve the best!",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={redHatDisplay.variable}>
      <body className="antialiased font-display">{children}</body>
    </html>
  );
}
