import type { Metadata } from "next";
import { Manrope, Mrs_Saint_Delafield, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const signature = Mrs_Saint_Delafield({
  variable: "--font-mrs-saint-delafield",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "MSH Sachwerte — Kapitalanlageimmobilien in Denkmal, Neubau & QNG und Bestand",
  description:
    "Aus gutem Einkommen bleibende Werte machen. Ausgewählte Kapitalanlageimmobilien in Denkmal, Neubau & QNG und Bestand — persönlich analysiert, strukturiert finanziert und langfristig begleitet.",
  openGraph: {
    title: "MSH Sachwerte — Aus gutem Einkommen bleibende Werte machen.",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${sourceSerif.variable} ${manrope.variable} ${signature.variable} antialiased`}>
      <body className="bg-ink text-white">{children}</body>
    </html>
  );
}
