// In production, route API calls through the same-origin Next.js rewrite.
// This keeps cookie-based sessions working on Vercel previews and avoids browser CORS
// failures when the Render API is hosted on a different origin. Configure BACKEND_URL
// in Vercel to the Render service origin (for example https://atlas-4-jc6k.onrender.com).
// Locally, call the backend directly unless NEXT_PUBLIC_API_URL is explicitly supplied.
export const API_URL =
  process.env.NODE_ENV === "production"
    ? "/api/v1"
    : process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

// All API calls share this wrapper so the browser sends and receives the httpOnly
// session cookie automatically. Same-origin proxying in production avoids CORS issues.
export function apiFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  return fetch(`${API_URL}${path}`, { ...init, credentials: "include" });
}
