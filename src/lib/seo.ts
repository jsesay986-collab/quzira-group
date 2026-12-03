import type { Metadata } from "next";

export const SITE_URL = "https://www.quozira.com";
export const SITE_NAME = "Quozira";
export const SITE_DESCRIPTION =
  "Quozira provides customer care, customer experience support, business operations and practical digital support for organisations.";
export const SOCIAL_IMAGE = "/quozira-social.jpg";

export function absoluteSiteUrl(path: string): string {
  return path === "/" ? SITE_URL : new URL(path, SITE_URL).toString();
}

type SeoMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

export function createSeoMetadata({
  title,
  description,
  path,
  type = "website",
}: SeoMetadataInput): Metadata {
  const url = absoluteSiteUrl(path);
  const image = absoluteSiteUrl(SOCIAL_IMAGE);
  const brandedTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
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
          alt: "Quozira",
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
