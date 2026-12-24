import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Manrope } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { defaultLocale, locales } from "@/i18n/config";

import "../globals.css";

import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import StructuredData from "@/components/StructuredData";
import CookieConsent from "@/components/CookieConsent";
import { LanguageProvider } from "@/contexts/LanguageContext";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE,
  absoluteSiteUrl,
  localizedSitePath,
} from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const bingSiteVerification = process.env.BING_SITE_VERIFICATION?.trim();
const siteVerification: NonNullable<Metadata["verification"]> = {
  ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
  ...(bingSiteVerification
    ? { other: { "msvalidate.01": bingSiteVerification } }
    : {}),
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Business Process Outsourcing and Customer Support in Africa",
    template: "%s | QUOZIRA",
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: [
      { url: "/quozira-tab-16.png", sizes: "16x16", type: "image/png" },
      { url: "/quozira-tab-32.png", sizes: "32x32", type: "image/png" },
      { url: "/quozira-tab-48.png", sizes: "48x48", type: "image/png" },
      { url: "/quozira-tab-96.png", sizes: "96x96", type: "image/png" },
      { url: "/quozira-tab-144.png", sizes: "144x144", type: "image/png" },
      { url: "/quozira-tab-192.png", sizes: "192x192", type: "image/png" },
      { url: "/quozira-tab-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon-quozira-tab.ico",
    apple: [{ url: "/quozira-tab-180.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Business Process Outsourcing and Customer Support in Africa | QUOZIRA",
    description: SITE_DESCRIPTION,
    url: absoluteSiteUrl(localizedSitePath(defaultLocale, "/")),
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: SOCIAL_IMAGE,
        width: 1200,
        height: 630,
        alt: "Official QUOZIRA logo and brand tagline",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Process Outsourcing and Customer Support in Africa | QUOZIRA",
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
  ...(Object.keys(siteVerification).length ? { verification: siteVerification } : {}),
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  if (!locales.some((supportedLocale) => supportedLocale === locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages({ locale });
  const tNav = await getTranslations({ locale, namespace: "nav" });

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <LanguageProvider>
            <StructuredData
              data={{
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "Organization",
                    "@id": `${SITE_URL}/#organization`,
                    name: SITE_NAME,
                    alternateName: "Quozira",
                    url: SITE_URL,
                    description: SITE_DESCRIPTION,
                    slogan: "Building a Better Tomorrow Together",
                    areaServed: [
                      { "@type": "Country", name: "Senegal" },
                      { "@type": "Continent", name: "Africa" },
                    ],
                    logo: {
                      "@type": "ImageObject",
                      url: absoluteSiteUrl("/quozira-logo-blue-clean.webp"),
                      width: 1181,
                      height: 294,
                    },
                  },
                  {
                    "@type": "WebSite",
                    "@id": `${SITE_URL}/#website`,
                    name: SITE_NAME,
                    url: absoluteSiteUrl(localizedSitePath(locale, "/")),
                    description: SITE_DESCRIPTION,
                    inLanguage: locale,
                    publisher: { "@id": `${SITE_URL}/#organization` },
                  },
                ],
              }}
            />
            <GoogleAnalytics />

            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-navy-900 focus:shadow-lg"
            >
              {tNav("skipToMain")}
            </a>

            <Header />

            <main id="main">{children}</main>

            <Footer />

            <CookieConsent />
          </LanguageProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
