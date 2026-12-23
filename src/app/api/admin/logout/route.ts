import { clearSessionCookie, destroyAdminSession } from "@/lib/auth";
import { isTrustedBrowserRequest, jsonError } from "@/lib/request";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isTrustedBrowserRequest(request)) return jsonError("Unable to sign out.", 403);
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.match(/(?:^|;\s*)listing_admin_session=([^;]+)/);
  const token = match?.[1] ? decodeURIComponent(match[1]) : undefined;
  await destroyAdminSession(token);
  return Response.json(
    { ok: true },
    { headers: { "cache-control": "no-store", "set-cookie": clearSessionCookie() } },
  );
}
