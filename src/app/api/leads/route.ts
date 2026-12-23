import { insertLead, parseLead } from "@/lib/leads";
import { clientIp, isTrustedBrowserRequest, jsonError, rateLimit } from "@/lib/request";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isTrustedBrowserRequest(request)) {
    return jsonError("Please submit this form from the listing page.", 403);
  }
  if (!rateLimit(`lead:${clientIp(request)}`, 8, 15 * 60 * 1000)) {
    return jsonError("Please wait a few minutes and try again.", 429);
  }

  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > 20_000) return jsonError("That form is too large.", 413);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Please fill out the form.", 400);
  }

  if (body && typeof body === "object" && "company" in body) {
    const honeypot = String((body as { company?: unknown }).company ?? "").trim();
    if (honeypot) return Response.json({ ok: true });
  }

  const parsed = parseLead(body);
  if (!parsed.ok) return jsonError(parsed.error, 400);

  await insertLead(parsed.lead);
  return Response.json({ ok: true }, { headers: { "cache-control": "no-store" } });
}
