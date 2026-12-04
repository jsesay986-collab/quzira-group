import type { MetadataRoute } from "next";
import { PUBLIC_PATHS } from "@/lib/public-routes";
import { absoluteSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.map((path) => ({
    url: absoluteSiteUrl(path),
  }));
}
