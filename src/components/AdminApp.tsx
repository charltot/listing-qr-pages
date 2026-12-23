"use client";

import { FormEvent, useEffect, useState } from "react";
import { listings } from "@/lib/listings";

type Lead = {
  id: number;
  created_at: string;
  listing_slug: string;
  visitor_type: string;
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

type Sign = {
  signNumber: number;
  listingSlug: string;
  listingAddress: string | null;
};

export function AdminApp({
  signedIn,
  passwordReady,
}: {
  signedIn: boolean;
  passwordReady: boolean;
}) {
  const [authed, setAuthed] = useState(signedIn);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [signs, setSigns] = useState<Sign[]>([]);

  async function load() {
    const [leadRes, signRes] = await Promise.all([
      fetch("/api/admin/leads"),
      fetch("/api/admin/signs"),
    ]);
    if (leadRes.status === 401 || signRes.status === 401) {
      setAuthed(false);
      return;
    }
    const leadData = (await leadRes.json()) as { leads: Lead[] };
    const signData = (await signRes.json()) as { signs: Sign[] };
    setLeads(leadData.leads);
    setSigns(signData.signs);
  }

  useEffect(() => {
    if (authed) void load();
  }, [authed]);

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setError(data.error || "Unable to sign in.");
      return;
    }
    setAuthed(true);
  }

  async function onLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setLeads([]);
  }

  async function onAssign(signNumber: number, listingSlug: string) {
    const response = await fetch("/api/admin/signs", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ signNumber, listingSlug }),
    });
    if (!response.ok) return;
    const data = (await response.json()) as { signs: Sign[] };
    setSigns(data.signs);
  }

  if (!authed) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-line bg-card p-6">
        <h1 className="serif text-3xl text-charcoal">Admin</h1>
        <p className="mt-3 leading-7 text-muted">
          This page is for Troy only. Listing pages stay public.
        </p>
        {!passwordReady ? (
          <p className="mt-4 text-sm text-red-700">
            The admin password is not set on this published app yet.
          </p>
        ) : null}
        <form onSubmit={onLogin} className="mt-5 space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Password</span>
            <input
              className="field"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          <button className="btn btn-dark w-full" type="submit">
            Sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="serif text-4xl text-charcoal">Leads and yard signs</h1>
          <p className="mt-2 text-muted">{leads.length} saved responses</p>
        </div>
        <div className="flex gap-2">
          <a className="btn btn-gold" href="/api/admin/export">
            Export CSV
          </a>
          <button className="btn btn-ghost" type="button" onClick={() => void onLogout()}>
            Sign out
          </button>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="serif text-2xl text-charcoal">Yard sign assignments</h2>
        <p className="text-muted">
          Reprinting is not required. Point a numbered sign at a different listing here.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="px-4 py-3">Sign</th>
                <th className="px-4 py-3">Public URL</th>
                <th className="px-4 py-3">Listing</th>
              </tr>
            </thead>
            <tbody>
              {signs.map((sign) => (
                <tr key={sign.signNumber} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-semibold">#{sign.signNumber}</td>
                  <td className="px-4 py-3">/sign/{sign.signNumber}</td>
                  <td className="px-4 py-3">
                    <select
                      className="field"
                      value={sign.listingSlug}
                      onChange={(event) => void onAssign(sign.signNumber, event.target.value)}
                    >
                      <option value="">Unassigned</option>
                      {listings.map((listing) => (
                        <option key={listing.slug} value={listing.slug}>
                          {listing.fullAddress}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="serif text-2xl text-charcoal">Neighbor and buyer responses</h2>
        <div className="space-y-3">
          {leads.length === 0 ? (
            <p className="rounded-2xl border border-line bg-card p-5 text-muted">No leads yet.</p>
          ) : (
            leads.map((lead) => (
              <article key={lead.id} className="rounded-2xl border border-line bg-card p-5">
                <p className="text-sm text-muted">
                  {new Date(lead.created_at).toLocaleString()} · {lead.visitor_type} ·{" "}
                  {lead.listing_slug}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-charcoal">{lead.full_name}</h3>
                <p>{lead.email}</p>
                {lead.phone ? <p>{lead.phone}</p> : null}
                {lead.street_address ? <p>{lead.street_address}</p> : null}
                {lead.preferred_time ? <p>Preferred: {lead.preferred_time}</p> : null}
                {lead.notes ? <p className="mt-2">{lead.notes}</p> : null}
                {lead.visitor_type === "neighbor" ? (
                  <p className="mt-2 text-sm text-muted">
                    Sale notice: {lead.notify_sold ? "yes" : "no"} · Nearby:{" "}
                    {lead.notify_nearby ? "yes" : "no"} · Value estimate:{" "}
                    {lead.want_valuation ? "yes" : "no"}
                  </p>
                ) : null}
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
