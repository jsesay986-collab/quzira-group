import { articles } from "@/data/articles";
import { industries } from "@/lib/industries-data";
import { serviceRouteAliases } from "@/lib/service-routes";
import type { NextRequest } from "next/server";

const notFoundPage = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, follow">
    <title>Page not found | Quozira</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 2rem; background: #f7f9fc; color: #08152f; font: 16px/1.6 system-ui, sans-serif; }
      main { width: min(100%, 36rem); padding: 3rem; border: 1px solid #dfe6f0; border-radius: 1.5rem; background: white; box-shadow: 0 24px 70px rgba(8, 21, 47, .08); }
      img { display: block; width: min(100%, 12rem); height: auto; margin-bottom: 2rem; }
      p { color: #53627a; }
      a { display: inline-block; margin-top: 1rem; padding: .7rem 1.2rem; border-radius: 999px; background: #275df5; color: white; font-weight: 700; text-decoration: none; }
      a:focus-visible { outline: 3px solid #8db4ff; outline-offset: 3px; }
    </style>
  </head>
  <body>
    <main>
      <a href="/" aria-label="Quozira home"><img src="/quozira-logo.png" alt="Quozira"></a>
      <h1>We couldn't find that page.</h1>
      <p>The link may be outdated, or the page may have moved.</p>
      <a href="/">Return to the Quozira home page</a>
    </main>
  </body>
</html>`;

function isKnownRoute(pathname: string): boolean {
  const [, section, slug] = pathname.split("/");

  if (!slug) {
    return true;
  }

  if (section === "services") {
    return Boolean(serviceRouteAliases[slug]);
  }

  if (section === "industries") {
    return industries.some((industry) => industry.slug === slug);
  }

  if (section === "insights") {
    return articles.some((article) => article.slug === slug);
  }

  return true;
}

export function proxy(request: NextRequest) {
  if (isKnownRoute(request.nextUrl.pathname)) {
    return;
  }

  return new Response(notFoundPage, {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, follow",
    },
  });
}

export const config = {
  matcher: ["/services/:slug", "/industries/:slug", "/insights/:slug"],
};
