import type { Metadata } from "next";
import "./globals.css";

// Using system font stack for better performance and reliability
// Red Hat Display will be loaded via Google Fonts CDN when deployed

export const metadata: Metadata = {
  metadataBase: new URL("https://voilaconcept.com"),
  title: "VOILÀ Concept Store | Because your dog deserves the best!",
  description: "Discover unique dog products, artisan treats, and exclusive experiences at VOILÀ Concept Store in Barcelona. Home of the famous Doggyccino™ and premium pet accessories.",
  keywords: ["concept store", "dogs", "Barcelona", "pet products", "dog bakery", "Doggyccino", "dog accessories", "pet store"],
  authors: [{ name: "VOILÀ Concept Store" }],
  openGraph: {
    title: "VOILÀ Concept Store | Because your dog deserves the best!",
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
    description: "Because your dog deserves the best!",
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-display">{children}</body>
    </html>
  );
}
