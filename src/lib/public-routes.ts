import { articles } from "@/data/articles";
import { locales } from "@/i18n/config";
import { industries } from "@/lib/industries-data";
import { serviceRouteAliases } from "@/lib/service-routes";

const staticPaths = [
  "/",
  "/about",
  "/services",
  "/industries",
  "/management",
  "/projects",
  "/pricing",
  "/why-quozira",
  "/insights",
  "/careers",
  "/contact",
  "/cookies",
  "/privacy",
  "/terms",
];

export const PUBLIC_PATHS = [
  ...staticPaths,
  ...Object.keys(serviceRouteAliases).map((slug) => `/services/${slug}`),
  ...industries.map((industry) => `/industries/${industry.slug}`),
  ...articles.map((article) => `/insights/${article.slug}`),
];

const currentPublicPaths = new Set(PUBLIC_PATHS);
const previousStaticPaths = new Set(staticPaths);
const supportedLocales = new Set<string>(locales);
const dynamicRouteSections = new Set(["services", "industries", "insights"]);
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function unlocalizedPath(path: string): string {
  const segments = path.slice(1).split("/");
  if (!supportedLocales.has(segments[0])) {
    return path;
  }

  return segments.length === 1 ? "/" : `/${segments.slice(1).join("/")}`;
}

export function isCurrentPublicPath(path: string): boolean {
  return (
    currentPublicPaths.has(path) ||
    currentPublicPaths.has(unlocalizedPath(path))
  );
}

export function isSitemapPath(path: string): boolean {
  const basePath = unlocalizedPath(path);
  if (currentPublicPaths.has(basePath) || previousStaticPaths.has(basePath)) {
    return true;
  }

  if (
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.includes("\\") ||
    path.includes("%") ||
    path.includes("?") ||
    path.includes("#")
  ) {
    return false;
  }

  const segments = basePath.slice(1).split("/");
  return (
    segments.length === 2 &&
    dynamicRouteSections.has(segments[0]) &&
    slugPattern.test(segments[1])
  );
}
