import { Buffer } from "node:buffer";
import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { locales } from "@/i18n/config";
import { isCurrentPublicPath, isSitemapPath, PUBLIC_PATHS } from "@/lib/public-routes";
import { submitIndexNowUrls } from "@/lib/indexnow";
import { absoluteSiteUrl, localizedSitePath } from "@/lib/seo";

const MAX_BODY_BYTES = 2 * 1024 * 1024;
const MAX_PATHS = 10_000;
const ALLOWED_FIELDS = new Set(["previousPaths", "changedPaths", "initialSync"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isLocalizedPath(path: string): boolean {
  return (
    !path.endsWith("/") &&
    locales.some(
      (locale) => path === `/${locale}` || path.startsWith(`/${locale}/`)
    )
  );
}

function hasValidBearerToken(request: Request, secret: string): boolean {
  const authorization = request.headers.get("authorization");
  const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return false;

  const supplied = Buffer.from(token, "utf8");
  const expected = Buffer.from(secret, "utf8");
  return (
    supplied.length === expected.length &&
    timingSafeEqual(supplied, expected)
  );
}

function invalidRequest(message: string, status = 400) {
  return NextResponse.json({ message }, { status });
}

export async function POST(request: Request) {
  const secret = process.env.INDEXNOW_DEPLOY_SECRET?.trim();
  if (!secret || secret.length < 32) {
    return invalidRequest("IndexNow callback is not configured.", 503);
  }
  if (!hasValidBearerToken(request, secret)) {
    return NextResponse.json(
      { message: "A valid bearer token is required." },
      { status: 401, headers: { "WWW-Authenticate": "Bearer" } }
    );
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return invalidRequest("A JSON request is required.", 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return invalidRequest("The request body is too large.", 413);
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return invalidRequest("The request body is too large.", 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return invalidRequest("The request body must be valid JSON.");
    }
    throw error;
  }

  if (
    !isRecord(payload) ||
    Object.keys(payload).some((key) => !ALLOWED_FIELDS.has(key))
  ) {
    return invalidRequest("The request body has an invalid shape.");
  }

  const previousPaths = payload.previousPaths;
  const changedPaths = payload.changedPaths;
  const initialSync = payload.initialSync;
  if (
    !isStringArray(previousPaths) ||
    !isStringArray(changedPaths) ||
    (initialSync !== undefined && typeof initialSync !== "boolean") ||
    previousPaths.length + changedPaths.length > MAX_PATHS
  ) {
    return invalidRequest("The request body has invalid path lists.");
  }
  if (
    initialSync === true &&
    (previousPaths.length > 0 || changedPaths.length > 0)
  ) {
    return invalidRequest(
      "An initial sync must not include previous or changed paths."
    );
  }
  if (
    previousPaths.some(
      (path) => !isLocalizedPath(path) || !isSitemapPath(path)
    ) ||
    changedPaths.some(
      (path) => !isLocalizedPath(path) || !isCurrentPublicPath(path)
    )
  ) {
    return invalidRequest("The request includes an invalid or non-public path.");
  }

  const currentPaths = locales.flatMap((locale) =>
    PUBLIC_PATHS.map((path) => localizedSitePath(locale, path))
  );
  const currentPathSet = new Set(currentPaths);
  const previousPathSet = new Set(previousPaths);
  const pathsToSubmit = new Set<string>();

  if (initialSync === true) {
    currentPaths.forEach((path) => pathsToSubmit.add(path));
  } else {
    currentPaths.forEach((path) => {
      if (!previousPathSet.has(path)) pathsToSubmit.add(path);
    });
    changedPaths.forEach((path) => pathsToSubmit.add(path));
    previousPaths.forEach((path) => {
      if (!currentPathSet.has(path)) pathsToSubmit.add(path);
    });
  }

  if (pathsToSubmit.size === 0) {
    return new Response(null, { status: 204 });
  }
  if (pathsToSubmit.size > MAX_PATHS) {
    return invalidRequest("The update set contains too many paths.", 413);
  }

  const result = await submitIndexNowUrls(
    [...pathsToSubmit].map((path) => absoluteSiteUrl(path))
  );
  if (!result.accepted) {
    const status =
      result.status >= 400 && result.status <= 599 ? result.status : 502;
    return NextResponse.json(
      { code: result.code, message: result.message },
      { status }
    );
  }

  return NextResponse.json(
    { submitted: result.submitted, status: result.status },
    { status: 202 }
  );
}
