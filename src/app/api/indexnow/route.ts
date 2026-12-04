import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { isCurrentPublicPath, isSitemapPath, PUBLIC_PATHS } from "@/lib/public-routes";
import { submitIndexNowUrls } from "@/lib/indexnow";
import { absoluteSiteUrl } from "@/lib/seo";

const MAX_BODY_BYTES = 1_000_000;
const MAX_PATHS = 10_000;
const noStoreHeaders = { "Cache-Control": "no-store" };

type DeploymentNotification = {
  previousPaths: string[];
  changedPaths: string[];
  initialSync?: boolean;
};

function jsonResponse(
  body: object,
  status: number
): NextResponse {
  return NextResponse.json(body, { status, headers: noStoreHeaders });
}

function hasValidBearerToken(request: Request, expectedToken: string): boolean {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return false;
  }

  const provided = Buffer.from(authorization.slice(7));
  const expected = Buffer.from(expectedToken);
  return (
    provided.length === expected.length &&
    timingSafeEqual(provided, expected)
  );
}

async function readBody(request: Request): Promise<string> {
  const reader = request.body?.getReader();
  if (!reader) {
    return "";
  }

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    totalBytes += value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new RangeError("Request body exceeds the allowed size.");
    }
    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function parseNotification(value: unknown): DeploymentNotification | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const body = value as Record<string, unknown>;
  if (
    !isStringArray(body.previousPaths) ||
    !isStringArray(body.changedPaths) ||
    (body.initialSync !== undefined && typeof body.initialSync !== "boolean") ||
    body.previousPaths.length > MAX_PATHS ||
    body.changedPaths.length > MAX_PATHS ||
    !body.previousPaths.every(isSitemapPath) ||
    !body.changedPaths.every(isCurrentPublicPath)
  ) {
    return null;
  }

  return {
    previousPaths: body.previousPaths,
    changedPaths: body.changedPaths,
    initialSync: body.initialSync === true,
  };
}

export async function POST(request: Request) {
  const deploymentSecret = process.env.INDEXNOW_DEPLOY_SECRET;
  if (!deploymentSecret || deploymentSecret.length < 32) {
    console.error("[indexnow] INDEXNOW_DEPLOY_SECRET is missing or too short.");
    return jsonResponse({ error: "IndexNow deployment notifications are not configured." }, 503);
  }

  if (!hasValidBearerToken(request, deploymentSecret)) {
    return jsonResponse({ error: "Unauthorized." }, 401);
  }

  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return jsonResponse({ error: "Content-Type must be application/json." }, 415);
  }

  let body: unknown;
  try {
    body = JSON.parse(await readBody(request));
  } catch (error) {
    if (error instanceof RangeError) {
      return jsonResponse({ error: error.message }, 413);
    }
    return jsonResponse({ error: "Request body must be valid JSON." }, 400);
  }

  const notification = parseNotification(body);
  if (!notification) {
    return jsonResponse({ error: "Invalid IndexNow notification payload." }, 400);
  }

  const previousPaths = new Set(notification.previousPaths);
  if (
    (notification.initialSync &&
      (notification.previousPaths.length !== 0 ||
        notification.changedPaths.length !== 0)) ||
    (!notification.initialSync && previousPaths.size === 0)
  ) {
    return jsonResponse(
      { error: "An empty previous sitemap is allowed only for an explicit initialSync." },
      400
    );
  }

  const currentPaths = new Set(PUBLIC_PATHS);
  const changedPaths = notification.initialSync
    ? PUBLIC_PATHS
    : [
        ...notification.changedPaths,
        ...PUBLIC_PATHS.filter((path) => !previousPaths.has(path)),
        ...[...previousPaths].filter((path) => !currentPaths.has(path)),
      ];
  const urls = [...new Set(changedPaths)].map(absoluteSiteUrl);

  if (urls.length === 0) {
    console.info("[indexnow] No public URLs changed.");
    return new NextResponse(null, { status: 204, headers: noStoreHeaders });
  }

  if (urls.length > MAX_PATHS) {
    return jsonResponse({ error: "The change set exceeds IndexNow's 10,000 URL limit." }, 413);
  }

  try {
    const result = await submitIndexNowUrls(urls);
    if (result.accepted) {
      console.info("[indexnow] URLs accepted.", {
        status: result.status,
        submitted: result.submitted,
      });
      return jsonResponse(
        { status: result.status, submitted: result.submitted },
        202
      );
    }

    console.warn("[indexnow] Submission was not accepted.", {
      code: result.code,
      status: result.status,
      submitted: urls.length,
    });
    return jsonResponse(
      { error: result.message, code: result.code },
      result.status >= 400 && result.status <= 599 ? result.status : 502
    );
  } catch (error) {
    console.error("[indexnow] Submission request failed.", {
      error: error instanceof Error ? error.message : "Unknown transport error",
    });
    return jsonResponse({ error: "IndexNow could not be reached." }, 502);
  }
}
