
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";

import "./globals.css";

import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import StructuredData from "@/components/StructuredData";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE,
  absoluteSiteUrl,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Customer care and business operations",
    template: "%s | Quozira",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "Customer care and business operations | Quozira",
    description: SITE_DESCRIPTION,
    url: absoluteSiteUrl("/"),
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: SOCIAL_IMAGE,
        width: 1200,
        height: 630,
        alt: "Quozira",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer care and business operations | Quozira",
    description: SITE_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: SITE_NAME,
                url: absoluteSiteUrl("/"),
                description: SITE_DESCRIPTION,
                logo: {
                  "@type": "ImageObject",
                  url: absoluteSiteUrl("/quozira-logo.png"),
                },
              },
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: SITE_NAME,
                url: absoluteSiteUrl("/"),
                description: SITE_DESCRIPTION,
                inLanguage: "en",
                publisher: { "@id": `${SITE_URL}/#organization` },
              },
            ],
          }}
        />
        <GoogleAnalytics />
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
