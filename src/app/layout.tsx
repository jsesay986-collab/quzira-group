
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Public_Sans, Source_Serif_4 } from "next/font/google";
import Script from "next/script";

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
    default: "Quozira | Customer care and business services",
    template: "%s | Quozira",
  },
  description:
    "Quozira provides customer care, customer experience and business operations support for organisations that want to be dependable for their customers.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <Script
          id="tawk-chat-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "window.Tawk_API = window.Tawk_API || {}; window.Tawk_LoadStart = new Date();",
          }}
        />
        <Script
          id="tawk-chat"
          src="https://embed.tawk.to/6b109d0862deab3c9d3192c1/1k8seaqrc"
          strategy="lazyOnload"
        />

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
