import { requireAdminRequest } from "@/lib/auth";
import { listLeads } from "@/lib/leads";
import { jsonError } from "@/lib/request";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await requireAdminRequest(request))) return jsonError("Sign in required.", 401);
  const leads = await listLeads();
  return Response.json({ leads }, { headers: { "cache-control": "private, no-store" } });
}
