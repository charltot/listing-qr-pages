import { requireAdminRequest } from "@/lib/auth";
import { isTrustedBrowserRequest, jsonError } from "@/lib/request";
import { getSignAssignments, setSignAssignment } from "@/lib/signs";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await requireAdminRequest(request))) return jsonError("Sign in required.", 401);
  const signs = await getSignAssignments();
  return Response.json({ signs }, { headers: { "cache-control": "private, no-store" } });
}

export async function POST(request: Request) {
  if (!(await requireAdminRequest(request))) return jsonError("Sign in required.", 401);
  if (!isTrustedBrowserRequest(request)) return jsonError("Unable to update signs.", 403);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Choose a sign and listing.", 400);
  }
  const data = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const signNumber = Number(data.signNumber);
  const listingSlug = typeof data.listingSlug === "string" ? data.listingSlug.trim() : "";

  try {
    await setSignAssignment(signNumber, listingSlug);
  } catch {
    return jsonError("That sign or listing could not be updated.", 400);
  }

  const signs = await getSignAssignments();
  return Response.json({ signs }, { headers: { "cache-control": "private, no-store" } });
}
