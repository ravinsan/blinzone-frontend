import "server-only";

export function getFrontendApiBaseUrl() {
  const configuredUrl =
    process.env.API_BASE_URL?.trim() || "http://localhost:8000";
  const normalizedUrl = configuredUrl
    .replace(/\/+$/, "")
    .replace(/\/api\/admin$/, "");

  return normalizedUrl.endsWith("/api")
    ? normalizedUrl
    : `${normalizedUrl}/api`;
}

export async function fetchFrontendApi(
  path: string,
  init: RequestInit = {},
) {
  const token = process.env.FRONTEND_API_TOKEN?.trim();
  if (!token) {
    throw new Error("FRONTEND_API_TOKEN must be configured to use the frontend API.");
  }

  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  headers.set("Authorization", `Bearer ${token}`);

  return fetch(`${getFrontendApiBaseUrl()}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
}
