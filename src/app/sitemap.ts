import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { PUBLIC_PATHS } from "@/lib/public-routes";
import { absoluteSiteUrl, localizedSitePath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    PUBLIC_PATHS.map((path) => ({
      url: absoluteSiteUrl(localizedSitePath(locale, path)),
    }))
  );
}
