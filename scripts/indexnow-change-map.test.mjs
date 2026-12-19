import assert from "node:assert/strict";
import test from "node:test";
import {
  getChangedPublicPaths,
  parseSitemapPaths,
} from "./indexnow-change-map.mjs";

const currentPaths = [
  "/",
  "/about",
  "/services",
  "/services/customer-care",
  "/industries",
  "/industries/healthcare",
  "/insights",
  "/insights/measuring-service-quality",
];

test("parses canonical sitemap URLs into paths", () => {
  const xml =
    '<urlset><url><loc>https://www.quozira.com/</loc></url>' +
    "<url><loc>https://www.quozira.com/about</loc></url></urlset>";

  assert.deepEqual(parseSitemapPaths(xml), ["/", "/about"]);
});

test("rejects foreign, queried, and duplicate sitemap URLs", () => {
  assert.throws(
    () => parseSitemapPaths("<urlset><url><loc>https://example.com/</loc></url></urlset>"),
    /non-canonical/
  );
  assert.throws(
    () => parseSitemapPaths("<urlset><url><loc>https://www.quozira.com/?preview=1</loc></url></urlset>"),
    /non-canonical/
  );
  assert.throws(
    () =>
      parseSitemapPaths(
        "<urlset><url><loc>https://www.quozira.com/about</loc></url>" +
          "<url><loc>https://www.quozira.com/about</loc></url></urlset>"
      ),
    /duplicate/
  );
});

test("maps page and content edits only to affected public routes", () => {
  assert.deepEqual(
    getChangedPublicPaths(["src/app/about/page.tsx"], currentPaths),
    ["/about"]
  );
  assert.deepEqual(
    getChangedPublicPaths(["src/data/articles.ts"], currentPaths),
    [
      "/",
      "/insights",
      "/insights/measuring-service-quality",
    ]
  );
  assert.deepEqual(
    getChangedPublicPaths(
      ["src/app/[locale]/services/[slug]/page.tsx"],
      currentPaths
    ),
    ["/services", "/services/customer-care"]
  );
});

test("maps edits to every localized route in the current sitemap", () => {
  const localizedPaths = [
    "/en",
    "/en/about",
    "/en/services",
    "/en/services/customer-care",
    "/fr",
    "/fr/about",
    "/fr/services",
    "/fr/services/customer-care",
  ];

  assert.deepEqual(
    getChangedPublicPaths(
      ["src/app/[locale]/services/[slug]/page.tsx"],
      localizedPaths
    ),
    [
      "/en/services",
      "/en/services/customer-care",
      "/fr/services",
      "/fr/services/customer-care",
    ]
  );
  assert.deepEqual(
    getChangedPublicPaths(["src/app/[locale]/about/page.tsx"], localizedPaths),
    ["/en/about", "/fr/about"]
  );
  assert.deepEqual(
    getChangedPublicPaths(["src/app/[locale]/page.tsx"], localizedPaths),
    ["/en", "/fr"]
  );
});

test("does not submit URLs for deployment-only changes", () => {
  assert.deepEqual(
    getChangedPublicPaths(
      [
        ".github/workflows/indexnow-after-vercel-deploy.yml",
        "scripts/indexnow-notify.mjs",
        "README.md",
      ],
      currentPaths
    ),
    []
  );
});
