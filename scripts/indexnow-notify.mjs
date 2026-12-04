import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import {
  getChangedPublicPaths,
  parseSitemapPaths,
} from "./indexnow-change-map.mjs";

const EXPECTED_REPOSITORY = "jsesay986-collab/quzira-group";
const CANONICAL_HOSTS = new Set(["www.quozira.com", "quozira.com"]);
const VERCEL_HOST_SUFFIX = ".vercel.app";
const MAX_SITEMAP_BYTES = 2_000_000;

function log(message) {
  console.info(`[indexnow-workflow] ${message}`);
}

function requireHttpsDeploymentUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("A deployment status did not include a valid URL.");
  }

  if (
    url.protocol !== "https:" ||
    (!CANONICAL_HOSTS.has(url.hostname) &&
      !url.hostname.endsWith(VERCEL_HOST_SUFFIX)) ||
    url.username !== "" ||
    url.password !== "" ||
    url.search !== "" ||
    url.hash !== "" ||
    (url.pathname !== "" && url.pathname !== "/")
  ) {
    throw new Error("A deployment status included an untrusted deployment URL.");
  }

  return url.origin;
}

async function githubJson(path, token) {
  const response = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
    },
    signal: AbortSignal.timeout(20_000),
  });

  if (!response.ok) {
    throw new Error(`GitHub deployment API returned HTTP ${response.status}.`);
  }

  return response.json();
}

async function getDeployments(repository, token) {
  const deployments = [];
  for (let page = 1; page <= 10; page += 1) {
    const batch = await githubJson(
      `/repos/${repository}/deployments?per_page=100&page=${page}`,
      token
    );
    if (!Array.isArray(batch)) {
      throw new Error("GitHub returned an invalid deployments response.");
    }
    deployments.push(...batch);
    if (batch.length < 100) return deployments;
  }

  throw new Error("Too many deployment records to safely locate the previous deployment.");
}

async function getSuccessfulStatus(repository, deploymentId, token) {
  const statuses = await githubJson(
    `/repos/${repository}/deployments/${deploymentId}/statuses?per_page=100`,
    token
  );
  if (!Array.isArray(statuses)) {
    throw new Error("GitHub returned invalid deployment statuses.");
  }
  return statuses.find(
    (status) => status.state === "success" && status.environment_url
  );
}

async function getSitemapPaths(baseUrl) {
  const response = await fetch(new URL("/sitemap.xml", baseUrl), {
    redirect: "error",
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) {
    throw new Error(`A deployment sitemap returned HTTP ${response.status}.`);
  }

  const xml = await response.text();
  if (Buffer.byteLength(xml, "utf8") > MAX_SITEMAP_BYTES) {
    throw new Error("A deployment sitemap exceeds the allowed size.");
  }
  return parseSitemapPaths(xml);
}

async function main() {
  const repository = process.env.GITHUB_REPOSITORY;
  const token = process.env.GITHUB_TOKEN;
  const deploySecret = process.env.INDEXNOW_DEPLOY_SECRET;
  const eventPath = process.env.GITHUB_EVENT_PATH;

  if (repository !== EXPECTED_REPOSITORY) {
    throw new Error("This workflow is restricted to the Quozira repository.");
  }
  if (!token || !deploySecret || deploySecret.length < 32 || !eventPath) {
    throw new Error("Required workflow secrets or event context are unavailable.");
  }

  const event = JSON.parse(await readFile(eventPath, "utf8"));
  const deployment = event.deployment;
  const deploymentStatus = event.deployment_status;
  if (
    deploymentStatus?.state !== "success" ||
    deployment?.production_environment !== true ||
    !["main", "refs/heads/main"].includes(deployment.ref)
  ) {
    log("Skipped a non-production or non-main deployment event.");
    return;
  }

  const currentSha = deployment.sha;
  if (!/^[a-f0-9]{40}$/i.test(currentSha)) {
    throw new Error("The production deployment did not include a valid commit SHA.");
  }
  const currentBaseUrl = requireHttpsDeploymentUrl(
    deploymentStatus.environment_url
  );
  const currentDeploymentId = deployment.id;

  const deployments = await getDeployments(repository, token);
  const previousCandidates = deployments.filter(
    (candidate) =>
      candidate.id !== currentDeploymentId &&
      candidate.sha !== currentSha &&
      candidate.ref === deployment.ref &&
      candidate.production_environment === true
  );

  let previousDeployment;
  let previousBaseUrl;
  for (const candidate of previousCandidates) {
    const status = await getSuccessfulStatus(repository, candidate.id, token);
    if (!status) continue;

    const candidateBaseUrl = requireHttpsDeploymentUrl(status.environment_url);
    if (candidateBaseUrl === currentBaseUrl) continue;

    previousDeployment = candidate;
    previousBaseUrl = candidateBaseUrl;
    break;
  }

  if (!previousDeployment || !previousBaseUrl) {
    throw new Error(
      "No immutable prior production deployment was found; refusing to submit an incomplete sitemap snapshot."
    );
  }

  const previousPaths = await getSitemapPaths(previousBaseUrl);
  const currentPaths = await getSitemapPaths(currentBaseUrl);
  const headSha = execFileSync("git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
  }).trim();
  if (headSha.toLowerCase() !== currentSha.toLowerCase()) {
    throw new Error("The checked-out commit does not match the deployed commit.");
  }

  const changedFiles = execFileSync(
    "git",
    ["diff", "--name-only", previousDeployment.sha, currentSha],
    { encoding: "utf8" }
  )
    .split(/\r?\n/)
    .filter(Boolean);
  const changedPaths = getChangedPublicPaths(changedFiles, currentPaths);

  const response = await fetch(new URL("/api/indexnow", currentBaseUrl), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${deploySecret}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ previousPaths, changedPaths }),
    signal: AbortSignal.timeout(30_000),
  });

  if (response.status === 204) {
    log("Deployment had no public URL changes; callback returned HTTP 204.");
    return;
  }
  if (response.status !== 202) {
    throw new Error(`The IndexNow callback returned HTTP ${response.status}.`);
  }

  const result = await response.json();
  if (
    !Number.isInteger(result.submitted) ||
    (result.status !== 200 && result.status !== 202)
  ) {
    throw new Error("The IndexNow callback returned an invalid success response.");
  }
  log(
    `IndexNow accepted ${result.submitted} URL(s) with upstream HTTP ${result.status}.`
  );
}

main().catch((error) => {
  console.error(
    `[indexnow-workflow] ${error instanceof Error ? error.message : "Unexpected failure."}`
  );
  process.exitCode = 1;
});
