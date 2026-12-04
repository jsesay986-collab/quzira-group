import "server-only";
import { isSitemapPath } from "@/lib/public-routes";
import { SITE_URL } from "@/lib/seo";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS_PER_REQUEST = 10_000;
const REQUEST_TIMEOUT_MS = 10_000;

export type IndexNowResult =
  | { accepted: true; status: 200 | 202; submitted: number }
  | {
      accepted: false;
      status: number;
      code: "configuration" | "key-file" | "rejected" | "rate-limited";
      message: string;
    };

function isCanonicalSiteUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.origin === new URL(SITE_URL).origin &&
      isSitemapPath(url.pathname) &&
      url.search === "" &&
      url.hash === "" &&
      url.username === "" &&
      url.password === ""
    );
  } catch {
    return false;
  }
}

export async function submitIndexNowUrls(
  urls: readonly string[]
): Promise<IndexNowResult> {
  const key = process.env.INDEXNOW_API_KEY?.trim();
  if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    return {
      accepted: false,
      status: 503,
      code: "configuration",
      message: "INDEXNOW_API_KEY is missing or invalid.",
    };
  }

  const uniqueUrls = [...new Set(urls)];
  if (
    uniqueUrls.length === 0 ||
    uniqueUrls.length > MAX_URLS_PER_REQUEST ||
    uniqueUrls.some((url) => !isCanonicalSiteUrl(url))
  ) {
    return {
      accepted: false,
      status: 400,
      code: "rejected",
      message: "The URL list is empty, too large, or contains a non-canonical URL.",
    };
  }

  const keyLocation = new URL(`/${key}.txt`, SITE_URL).toString();
  const keyFileResponse = await fetch(keyLocation, {
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (
    !keyFileResponse.ok ||
    (await keyFileResponse.text()).trim() !== key
  ) {
    return {
      accepted: false,
      status: 403,
      code: "key-file",
      message: "The configured IndexNow key does not match its public key file.",
    };
  }

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key,
      urlList: uniqueUrls,
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (response.status === 200 || response.status === 202) {
    return {
      accepted: true,
      status: response.status,
      submitted: uniqueUrls.length,
    };
  }

  return {
    accepted: false,
    status: response.status,
    code: response.status === 429 ? "rate-limited" : "rejected",
    message:
      response.status === 400
        ? "IndexNow rejected the request format."
        : response.status === 403
          ? "IndexNow rejected the key or key file."
          : response.status === 422
            ? "IndexNow rejected the host or URL list."
            : response.status === 429
              ? "IndexNow rate-limited the request; it was not retried."
              : `IndexNow returned HTTP ${response.status}.`,
  };
}
