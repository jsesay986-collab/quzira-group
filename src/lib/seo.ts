import type { Metadata } from "next";
import { defaultLocale, locales } from "@/i18n/config";

export const SITE_URL = "https://www.quozira.com";
export const SITE_NAME = "QUOZIRA";
export const SITE_DESCRIPTION =
  "QUOZIRA provides customer service outsourcing, call centre services and back-office business process outsourcing (BPO) for organisations in Senegal and across Africa.";
export const SOCIAL_IMAGE = "/quozira-social.jpg";

export function absoluteSiteUrl(path: string): string {
  return path === "/" ? SITE_URL : new URL(path, SITE_URL).toString();
}

export function localizedSitePath(locale: string, path: string): string {
  return `/${locale}${path === "/" ? "" : path}`;
}

type SeoMetadataInput = {
  title: string;
  description: string;
  path: string;
  locale: string;
  type?: "website" | "article";
};

export function createSeoMetadata({
  title,
  description,
  path,
  locale,
  type = "website",
}: SeoMetadataInput): Metadata {
  const url = absoluteSiteUrl(localizedSitePath(locale, path));
  const image = absoluteSiteUrl(SOCIAL_IMAGE);
  const brandedTitle = `${title} | ${SITE_NAME}`;
  const languages = Object.fromEntries([
    ...locales.map((supportedLocale) => [
      supportedLocale,
      absoluteSiteUrl(localizedSitePath(supportedLocale, path)),
    ]),
    [
      "x-default",
      absoluteSiteUrl(localizedSitePath(defaultLocale, path)),
    ],
  ]);

  return {
    title: { absolute: brandedTitle },
    description,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title: brandedTitle,
      description,
      url,
      siteName: SITE_NAME,
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "Official QUOZIRA logo and brand tagline",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [image],
    },
  };
}
