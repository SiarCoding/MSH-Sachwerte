import type { Metadata } from "next";
import { Spectral } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

const tasa = localFont({
  variable: "--font-tasa",
  src: "../fonts/TASAOrbiter-Variable.woff2",
  weight: "400 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ashford & Co — Real Estate Framer Template",
  description:
    "Explore a curated selection of premium properties across the most desirable markets—carefully chosen for lifestyle, value, and long-term investment potential.",
  icons: {
    icon: "/seo/favicon.png",
    apple: "/seo/apple-touch-icon.png",
  },
  openGraph: {
    title: "Ashford & Co — Real Estate Framer Template",
    images: ["/seo/og-image.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spectral.variable} ${tasa.variable} antialiased`}>
      <body className="bg-ink text-white">{children}</body>
    </html>
  );
}
