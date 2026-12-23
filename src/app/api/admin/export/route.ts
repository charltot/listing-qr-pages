import { requireAdminRequest } from "@/lib/auth";
import { leadsToCsv, listLeads } from "@/lib/leads";
import { jsonError } from "@/lib/request";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await requireAdminRequest(request))) return jsonError("Sign in required.", 401);
  const csv = leadsToCsv(await listLeads());
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="listing-leads.csv"',
      "cache-control": "private, no-store",
    },
  });
}
