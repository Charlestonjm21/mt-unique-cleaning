import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "M & T Unique Cleaning LLC | Cleaning, Pressure Washing & More in the Triad",
  description:
    "Family-owned cleaning company serving the Triad area. Residential, commercial, office cleaning, pressure washing, laundry, and trash removal. Call (336) 693-7948 for a free quote.",
  keywords: [
    "cleaning service Graham NC",
    "pressure washing Burlington NC",
    "office cleaning Triad",
    "residential cleaning Greensboro",
    "trash removal",
    "laundry service",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable}`}>
      <body className="font-sans grain">{children}</body>
    </html>
  );
}
