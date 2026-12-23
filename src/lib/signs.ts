import { sql } from "./db";
import { getListing } from "./listings";

export const SIGN_NUMBERS = Array.from({ length: 20 }, (_, i) => i + 1);

export const defaultSignAssignments: Record<number, string> = Object.fromEntries(
  SIGN_NUMBERS.map((n) => [n, n === 1 ? "1608-dodd-trail" : ""]),
);

export type SignAssignment = {
  signNumber: number;
  listingSlug: string;
  listingAddress: string | null;
  updatedAt: string | null;
};

export async function getSignAssignments(): Promise<SignAssignment[]> {
  const rows = await sql<{
    sign_number: number;
    listing_slug: string;
    updated_at: Date | string;
  }>("select sign_number, listing_slug, updated_at from sign_assignments order by sign_number");

  const byNumber = new Map(rows.map((row) => [row.sign_number, row]));

  return SIGN_NUMBERS.map((signNumber) => {
    const row = byNumber.get(signNumber);
    const listingSlug = row?.listing_slug ?? defaultSignAssignments[signNumber] ?? "";
    const listing = listingSlug ? getListing(listingSlug) : undefined;
    return {
      signNumber,
      listingSlug,
      listingAddress: listing?.fullAddress ?? null,
      updatedAt: row?.updated_at ? new Date(row.updated_at).toISOString() : null,
    };
  });
}

export async function resolveSign(signNumber: number): Promise<string | null> {
  if (!SIGN_NUMBERS.includes(signNumber)) return null;
  const rows = await sql<{ listing_slug: string }>(
    "select listing_slug from sign_assignments where sign_number = $1",
    [signNumber],
  );
  const slug = rows[0]?.listing_slug ?? defaultSignAssignments[signNumber] ?? "";
  if (!slug || !getListing(slug)) return null;
  return slug;
}

export async function setSignAssignment(signNumber: number, listingSlug: string): Promise<void> {
  if (!SIGN_NUMBERS.includes(signNumber)) {
    throw new Error("Unknown sign number");
  }
  if (listingSlug && !getListing(listingSlug)) {
    throw new Error("Unknown listing");
  }
  await sql(
    `insert into sign_assignments (sign_number, listing_slug, updated_at)
     values ($1, $2, now())
     on conflict (sign_number)
     do update set listing_slug = excluded.listing_slug, updated_at = now()`,
    [signNumber, listingSlug],
  );
}
