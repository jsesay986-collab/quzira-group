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
    getChangedPublicPaths(["src/app/services/[slug]/page.tsx"], currentPaths),
    ["/services", "/services/customer-care"]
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
