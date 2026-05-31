import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Industrial Integrity Roofing | Precision Roofing for Enterprise Excellence",
  description: "Delivering structural integrity and weather-proof durability for complex industrial, commercial, and luxury residential projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${montserrat.variable} ${inter.variable} font-inter min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
