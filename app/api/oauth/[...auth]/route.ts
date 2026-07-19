import type { NextRequest } from "next/server";

/**
 * Decap CMS GitHub OAuth proxy (Vercel serverless route handler).
 *
 * Decap's `github` backend in `public/admin/config.yml` sets
 * `backend.auth_endpoint: "/api/oauth"`. The proxy:
 *   GET  /api/oauth                  → redirect to GitHub authorize
 *   GET  /api/oauth/callback?code=… → exchange code for token, postMessage it back
 *   GET  /api/oauth/logout           → 204 no-content
 *
 * Required env (Vercel project + `.env.local`):
 *   GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, NEXT_PUBLIC_SITE_URL (origin)
 *
 * README documents the GitHub OAuth App setup. Without these env vars,
 * `/admin` shows a GitHub login error — expected at first run before env is set.
 */

const ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const CLIENT_ID = process.env.GITHUB_CLIENT_ID;
const CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET;
const SCOPES = "repo,user";
const STATE = "decap-" + Math.random().toString(36).slice(2, 10);

function authorizeRedirect(): Response {
  if (!CLIENT_ID) {
    return new Response(
      "GITHUB_CLIENT_ID is not set. See README → OAuth setup.",
      { status: 500, headers: { "content-type": "text/plain" } }
    );
  }
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: `${ORIGIN}/api/oauth/callback`,
    scope: SCOPES,
    state: STATE,
  });
  return Response.redirect(
    `https://github.com/login/oauth/authorize?${params}`,
    302
  );
}

async function exchangeCode(code: string): Promise<string | null> {
  if (!CLIENT_ID || !CLIENT_SECRET) return null;
  const body = {
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    code,
    redirect_uri: `${ORIGIN}/api/oauth/callback`,
  };
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string; error?: string };
  return data.access_token ?? null;
}

async function callback(req: NextRequest): Promise<Response> {
  const code = req.nextUrl.searchParams.get("code");
  if (!code) return new Response("missing code", { status: 400 });

  const token = await exchangeCode(code);
  const payload = token
    ? { provider: "github", token }
    : { provider: "github", error: "exchange_failed" };

  // Decap's window listens for `authorization:github:<json>` postMessage.
  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Authenticating…</title></head>
<body style="font-family:system-ui;padding:2rem;background:#f4efe8;color:#1a1816">
<p>Finishing sign-in…</p>
<script>
window.opener.postMessage(
  "authorization:github:" + ${JSON.stringify(JSON.stringify(payload))},
  ${JSON.stringify(ORIGIN)}
);
setTimeout(function () { window.close(); }, 250);
</script>
</body></html>`;

  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export async function GET(req: NextRequest): Promise<Response> {
  const pathname = req.nextUrl.pathname.replace(/\/+$/, "");

  if (pathname === "/api/oauth/callback") return callback(req);
  if (pathname === "/api/oauth/logout") return new Response(null, { status: 204 });
  return authorizeRedirect();
}
