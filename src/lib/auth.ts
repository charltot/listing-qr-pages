import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "./db";

const COOKIE = "listing_admin_session";
const SESSION_DAYS = 14;

function published(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

export function adminPasswordConfigured(): boolean {
  return adminPassword() !== "";
}

export function adminPassword(): string {
  const fromEnv = process.env.ADMIN_PASSWORD?.trim() ?? "";
  if (fromEnv) return fromEnv;
  if (!published()) return "local-dev-admin";
  return "";
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function passwordsMatch(provided: string, expected: string): boolean {
  const a = createHash("sha256").update(provided).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export async function verifyAdminPassword(provided: string): Promise<boolean> {
  const expected = adminPassword();
  if (!expected) return false;
  return passwordsMatch(provided, expected);
}

export async function createAdminSession(): Promise<string> {
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await sql("insert into admin_sessions (token_hash, expires_at) values ($1, $2)", [
    hashToken(token),
    expires.toISOString(),
  ]);
  await sql("delete from admin_sessions where expires_at < now()");
  return token;
}

export async function destroyAdminSession(token: string | undefined): Promise<void> {
  if (!token) return;
  await sql("delete from admin_sessions where token_hash = $1", [hashToken(token)]);
}

export async function isValidAdminToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const rows = await sql<{ token_hash: string }>(
    "select token_hash from admin_sessions where token_hash = $1 and expires_at > now()",
    [hashToken(token)],
  );
  return rows.length > 0;
}

export async function readAdminCookie(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(COOKIE)?.value;
}

export async function requireAdminRequest(request: Request): Promise<boolean> {
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.match(/(?:^|;\s*)listing_admin_session=([^;]+)/);
  const token = match?.[1] ? decodeURIComponent(match[1]) : undefined;
  return isValidAdminToken(token);
}

export function sessionCookie(token: string, maxAgeSeconds: number): string {
  const secure = published() ? "; Secure" : "";
  return `${COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}${secure}`;
}

export function clearSessionCookie(): string {
  const secure = published() ? "; Secure" : "";
  return `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}

export const SESSION_MAX_AGE = SESSION_DAYS * 24 * 60 * 60;
