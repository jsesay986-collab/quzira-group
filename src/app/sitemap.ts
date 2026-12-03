import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { industries } from "@/lib/industries-data";
import { serviceRouteAliases } from "@/lib/service-routes";
import { absoluteSiteUrl } from "@/lib/seo";

const staticPaths = [
  "/",
  "/about",
  "/services",
  "/industries",
  "/management",
  "/projects",
  "/why-quozira",
  "/insights",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...Object.keys(serviceRouteAliases).map((slug) => `/services/${slug}`),
    ...industries.map((industry) => `/industries/${industry.slug}`),
    ...articles.map((article) => `/insights/${article.slug}`),
  ];

  return paths.map((path) => ({
    url: absoluteSiteUrl(path),
  }));
}
