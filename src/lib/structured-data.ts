import { absoluteSiteUrl, localizedSitePath } from "@/lib/seo";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function createBreadcrumbSchema(
  items: BreadcrumbItem[],
  locale: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteSiteUrl(localizedSitePath(locale, item.path)),
    })),
  };
}
