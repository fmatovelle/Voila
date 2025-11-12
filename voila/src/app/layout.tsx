import type { Metadata } from "next";
import { Red_Hat_Display } from "next/font/google";
import "./globals.css";

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VOILÀ Concept Store | Because your dog deserve the best!",
  description: "Discover unique dog products and experiences at VOILÀ Concept Store in Barcelona, Spain.",
  keywords: ["concept store", "dogs", "Barcelona", "pet products", "dog bakery"],
  authors: [{ name: "VOILÀ Concept Store" }],
  openGraph: {
    title: "VOILÀ Concept Store",
    description: "Because your dog deserve the best!",
    url: "https://voilaconcept.com",
    siteName: "VOILÀ Concept Store",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={redHatDisplay.variable}>
      <body className="antialiased font-body">{children}</body>
    </html>
  );
}
