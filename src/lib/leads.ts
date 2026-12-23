import { sql } from "./db";
import { getListing } from "./listings";

export type VisitorType = "neighbor" | "buyer";

export type LeadInput = {
  listingSlug: string;
  visitorType: VisitorType;
  fullName: string;
  email: string;
  phone?: string;
  streetAddress?: string;
  preferredTime?: string;
  notes?: string;
  notifySold?: boolean;
  notifyNearby?: boolean;
  wantValuation?: boolean;
};

export type LeadRow = {
  id: number;
  created_at: string;
  listing_slug: string;
  visitor_type: VisitorType;
  full_name: string;
  email: string;
  phone: string | null;
  street_address: string | null;
  preferred_time: string | null;
  notes: string | null;
  notify_sold: boolean | null;
  notify_nearby: boolean | null;
  want_valuation: boolean | null;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function parseLead(body: unknown): { ok: true; lead: LeadInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Please fill out the form." };
  const data = body as Record<string, unknown>;
  const listingSlug = clean(data.listingSlug, 80);
  const visitorType = clean(data.visitorType, 20);
  const fullName = clean(data.fullName, 120);
  const email = clean(data.email, 160).toLowerCase();
  const phone = clean(data.phone, 40);
  const streetAddress = clean(data.streetAddress, 200);
  const preferredTime = clean(data.preferredTime, 160);
  const notes = clean(data.notes, 2000);

  if (!getListing(listingSlug)) return { ok: false, error: "This listing is not available." };
  if (visitorType !== "neighbor" && visitorType !== "buyer") {
    return { ok: false, error: "Please choose neighbor or buyer." };
  }
  if (fullName.length < 2) return { ok: false, error: "Please enter your full name." };
  if (!EMAIL.test(email)) return { ok: false, error: "Please enter a valid email." };

  if (visitorType === "neighbor") {
    if (streetAddress.length < 3) return { ok: false, error: "Please enter your street address." };
    return {
      ok: true,
      lead: {
        listingSlug,
        visitorType,
        fullName,
        email,
        phone: phone || undefined,
        streetAddress,
        notes: notes || undefined,
        notifySold: Boolean(data.notifySold),
        notifyNearby: Boolean(data.notifyNearby),
        wantValuation: Boolean(data.wantValuation),
      },
    };
  }

  if (phone.replace(/\D/g, "").length < 7) {
    return { ok: false, error: "Please enter a phone number so I can reach you." };
  }

  return {
    ok: true,
    lead: {
      listingSlug,
      visitorType,
      fullName,
      email,
      phone,
      preferredTime: preferredTime || undefined,
      notes: notes || undefined,
    },
  };
}

export async function insertLead(lead: LeadInput): Promise<void> {
  await sql(
    `insert into leads (
      listing_slug, visitor_type, full_name, email, phone, street_address,
      preferred_time, notes, notify_sold, notify_nearby, want_valuation
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
    [
      lead.listingSlug,
      lead.visitorType,
      lead.fullName,
      lead.email,
      lead.phone ?? null,
      lead.streetAddress ?? null,
      lead.preferredTime ?? null,
      lead.notes ?? null,
      lead.notifySold ?? null,
      lead.notifyNearby ?? null,
      lead.wantValuation ?? null,
    ],
  );
}

export async function listLeads(): Promise<LeadRow[]> {
  return sql<LeadRow>(
    `select id, created_at, listing_slug, visitor_type, full_name, email, phone,
            street_address, preferred_time, notes, notify_sold, notify_nearby, want_valuation
     from leads
     order by created_at desc
     limit 2000`,
  );
}

export function leadsToCsv(rows: LeadRow[]): string {
  const header = [
    "id",
    "created_at",
    "listing_slug",
    "visitor_type",
    "full_name",
    "email",
    "phone",
    "street_address",
    "preferred_time",
    "notes",
    "notify_sold",
    "notify_nearby",
    "want_valuation",
  ];
  const escape = (value: unknown) => {
    const text = value == null ? "" : String(value);
    if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
    return text;
  };
  const lines = [header.join(",")];
  for (const row of rows) {
    lines.push(
      [
        row.id,
        row.created_at,
        row.listing_slug,
        row.visitor_type,
        row.full_name,
        row.email,
        row.phone,
        row.street_address,
        row.preferred_time,
        row.notes,
        row.notify_sold,
        row.notify_nearby,
        row.want_valuation,
      ]
        .map(escape)
        .join(","),
    );
  }
  return lines.join("\n");
}
