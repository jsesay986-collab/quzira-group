const CANONICAL_ORIGIN = "https://www.quozira.com";
const SUPPORTED_LOCALES = [
  "en",
  "fr",
  "es",
  "de",
  "pt",
  "ar",
  "zh",
  "ja",
  "ru",
  "hi",
];

function decodeXmlText(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

export function parseSitemapPaths(xml) {
  if (typeof xml !== "string" || !/<urlset(?:\s|>)/i.test(xml)) {
    throw new Error("The deployment sitemap is not a valid urlset.");
  }

  const locations = [
    ...xml.matchAll(/<loc(?:\s[^>]*)?>([\s\S]*?)<\/loc>/gi),
  ].map((match) => decodeXmlText(match[1].trim()));

  if (locations.length === 0) {
    throw new Error("The deployment sitemap contains no URLs.");
  }

  const paths = locations.map((location) => {
    let url;
    try {
      url = new URL(location);
    } catch {
      throw new Error("The deployment sitemap contains an invalid URL.");
    }

    if (
      url.origin !== CANONICAL_ORIGIN ||
      url.username !== "" ||
      url.password !== "" ||
      url.search !== "" ||
      url.hash !== ""
    ) {
      throw new Error("The deployment sitemap contains a non-canonical URL.");
    }

    return url.pathname;
  });

  if (new Set(paths).size !== paths.length) {
    throw new Error("The deployment sitemap contains duplicate paths.");
  }

  return paths;
}

export function getChangedPublicPaths(changedFiles, currentPaths) {
  const current = new Set(currentPaths);
  const changed = new Set();
  const add = (path) => {
    if (current.has(path)) changed.add(path);
    const localizedSuffix = path === "/" ? "" : path;
    for (const locale of SUPPORTED_LOCALES) {
      const localizedPath = `/${locale}${localizedSuffix}`;
      if (current.has(localizedPath)) changed.add(localizedPath);
    }
  };
  const addSection = (section) => {
    for (const path of current) {
      if (
        path === `/${section}` ||
        path.startsWith(`/${section}/`) ||
        SUPPORTED_LOCALES.some(
          (locale) =>
            path === `/${locale}/${section}` ||
            path.startsWith(`/${locale}/${section}/`)
        )
      ) {
        changed.add(path);
      }
    }
  };
  const addAll = () => {
    for (const path of current) changed.add(path);
  };

  for (const rawFile of changedFiles) {
    const file = rawFile.replace(/\\/g, "/").replace(/^\.\//, "");

    if (
      file === "src/app/layout.tsx" ||
      file === "src/app/globals.css" ||
      file === "src/proxy.ts" ||
      file === "src/lib/data.ts" ||
      file === "src/lib/photos.ts" ||
      file === "src/lib/seo.ts" ||
      file === "src/lib/structured-data.ts" ||
      file === "src/lib/ui.ts" ||
      file.startsWith("src/components/") ||
      file === "next.config.ts" ||
      file === "package.json" ||
      file === "package-lock.json" ||
      /^public\/.+\.(?:png|jpe?g|webp|svg)$/i.test(file)
    ) {
      addAll();
      continue;
    }

    if (file === "src/data/articles.ts" || file === "src/lib/insights.ts") {
      add("/");
      addSection("insights");
      continue;
    }

    if (file === "src/lib/industries-data.ts") {
      add("/");
      addSection("industries");
      continue;
    }

    if (
      file === "src/lib/service-routes.ts" ||
      file === "src/lib/services-catalog.ts"
    ) {
      addSection("services");
      continue;
    }

    if (
      file === "src/app/sitemap.ts" ||
      file === "src/app/robots.ts" ||
      file === "src/lib/public-routes.ts" ||
      file === "src/lib/indexnow.ts" ||
      file === "src/app/api/indexnow/route.ts" ||
      file.startsWith("scripts/") ||
      file.startsWith(".github/")
    ) {
      continue;
    }

    const page = file.match(/^src\/app\/(.+\/)?page\.tsx$/);
    if (page) {
      const sourceSegments = (page[1] ?? "").split("/").filter(Boolean);
      const localeIndex = sourceSegments.indexOf("[locale]");
      const segments =
        localeIndex >= 0 ? sourceSegments.slice(localeIndex + 1) : sourceSegments;
      const dynamicIndex = segments.findIndex((segment) =>
        /^\[.+\]$/.test(segment)
      );

      if (dynamicIndex >= 0) {
        const section = segments.slice(0, dynamicIndex).join("/");
        if (section) addSection(section);
        else addAll();
      } else {
        add(`/${segments.join("/")}`);
      }
      continue;
    }

    if (file.startsWith("src/")) {
      addAll();
    }
  }

  return [...changed].sort();
}
