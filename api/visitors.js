// Returns the same visitor count shown in the Vercel Web Analytics dashboard.
// Set VERCEL_ACCESS_TOKEN (Vercel Account Settings -> Tokens) and optionally
// VERCEL_PROJECT_ID / VERCEL_TEAM_ID in Project Settings -> Environment Variables.
// Without a token, a shared counter provides a real cross-visitor fallback.
const VERCEL_ANALYTICS_ENDPOINT =
  "https://api.vercel.com/v1/query/web-analytics/visits/count";
const FALLBACK_BADGE_URL =
  "https://visitor-badge.laobi.icu/badge?page_id=myojetaung-portfolio";
const REQUEST_TIMEOUT_MS = 5000;

async function fetchVercelVisitors() {
  const token = (process.env.VERCEL_ACCESS_TOKEN || process.env.VERCEL_TOKEN || "").trim();
  if (!token) return null;

  const projectId = (
    process.env.VERCEL_PROJECT_ID ||
    process.env.VERCEL_PROJECT_NAME ||
    "portfolio"
  ).trim();

  const url = new URL(VERCEL_ANALYTICS_ENDPOINT);
  url.searchParams.set("projectId", projectId);
  const teamId = (process.env.VERCEL_TEAM_ID || "").trim();
  if (teamId) url.searchParams.set("teamId", teamId);

  const result = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!result.ok) {
    throw new Error(`Vercel Analytics responded with ${result.status}`);
  }

  const data = await result.json();
  const visitors = data?.data?.visitors;
  return typeof visitors === "number" ? visitors : null;
}

async function fetchSharedCounter() {
  const result = await fetch(FALLBACK_BADGE_URL, {
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!result.ok) {
    throw new Error(`Shared counter responded with ${result.status}`);
  }

  const svg = await result.text();
  const matches = [...svg.matchAll(/>(\d+)<\/text>/g)];
  const count = Number(matches.at(-1)?.[1]);
  return Number.isFinite(count) ? count : null;
}

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed." });
  }

  response.setHeader("Cache-Control", "no-store, max-age=0");
  response.setHeader("Content-Type", "application/json");

  try {
    const count = await fetchVercelVisitors();
    if (count !== null) {
      return response.status(200).json({ count, source: "vercel-analytics" });
    }
  } catch (error) {
    console.error("Vercel Analytics lookup failed, using shared counter:", error);
  }

  try {
    const count = await fetchSharedCounter();
    if (count !== null) {
      return response.status(200).json({ count, source: "shared-counter" });
    }
  } catch (error) {
    console.error("Shared counter lookup failed:", error);
  }

  return response.status(502).json({ error: "Visitor count is currently unavailable." });
}
