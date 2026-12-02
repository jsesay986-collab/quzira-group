
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Public_Sans, Source_Serif_4 } from "next/font/google";

import "./globals.css";

import Header from "@/components/Header";
import { Footer } from "@/components/Footer";

const sans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Quzira | Customer care and business services",
    template: "%s | Quzira",
  },
  description:
    "Quzira provides customer care, customer experience and business operations support for organisations that want to be dependable for their customers.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-navy-900 focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
