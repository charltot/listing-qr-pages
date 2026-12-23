import {
  SESSION_MAX_AGE,
  createAdminSession,
  sessionCookie,
  verifyAdminPassword,
} from "@/lib/auth";
import { clientIp, isTrustedBrowserRequest, jsonError, rateLimit } from "@/lib/request";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isTrustedBrowserRequest(request)) return jsonError("Unable to sign in.", 403);
  if (!rateLimit(`admin-login:${clientIp(request)}`, 8, 15 * 60 * 1000)) {
    return jsonError("Please wait a few minutes and try again.", 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Enter the admin password.", 400);
  }
  const password =
    body && typeof body === "object" && "password" in body
      ? String((body as { password?: unknown }).password ?? "")
      : "";

  if (!(await verifyAdminPassword(password))) {
    return jsonError("That password did not match.", 401);
  }

  const token = await createAdminSession();
  return Response.json(
    { ok: true },
    {
      headers: {
        "cache-control": "no-store",
        "set-cookie": sessionCookie(token, SESSION_MAX_AGE),
      },
    },
  );
}
