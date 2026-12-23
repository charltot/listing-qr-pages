import { AdminApp } from "@/components/AdminApp";
import { adminPasswordConfigured, isValidAdminToken, readAdminCookie } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin · Listing leads",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const signedIn = await isValidAdminToken(await readAdminCookie());
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <AdminApp signedIn={signedIn} passwordReady={adminPasswordConfigured()} />
    </div>
  );
}
