import type { MetadataRoute } from "next";
import { defaultLocale } from "@/i18n/config";
import { SITE_DESCRIPTION, localizedSitePath } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "QUOZIRA",
    short_name: "QUOZIRA",
    description: SITE_DESCRIPTION,
    start_url: localizedSitePath(defaultLocale, "/"),
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#081a2c",
    icons: [
      {
        src: "/quozira-q-transparent.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/android-chrome-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/android-chrome-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
