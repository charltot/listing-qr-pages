"use client";

import { FormEvent, useState } from "react";
import type { Listing } from "@/lib/listings";

type Path = "neighbor" | "buyer";

export function LeadForms({ listing }: { listing: Listing }) {
  const [path, setPath] = useState<Path>("neighbor");

  return (
    <section className="space-y-5">
      <div>
        <h2 className="serif text-3xl text-charcoal">How can I help?</h2>
        <p className="mt-2 text-muted">
          Pick the path that fits. The photos and details stay right below either way.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setPath("neighbor")}
          className={`rounded-3xl border p-5 text-left ${
            path === "neighbor" ? "border-gold bg-card shadow-sm" : "border-line bg-white"
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-deep">
            Sawyer Green
          </p>
          <p className="serif mt-2 text-2xl text-charcoal">I&apos;m a Neighbor</p>
          <p className="mt-2 text-muted">Sale price updates and nearby market notes.</p>
        </button>
        <button
          type="button"
          onClick={() => setPath("buyer")}
          className={`rounded-3xl border p-5 text-left ${
            path === "buyer" ? "border-gold bg-card shadow-sm" : "border-line bg-white"
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-deep">
            Tour the home
          </p>
          <p className="serif mt-2 text-2xl text-charcoal">I&apos;m a Buyer / Just Looking</p>
          <p className="mt-2 text-muted">Photos, video, and a showing request.</p>
        </button>
      </div>

      {path === "neighbor" ? <NeighborForm listing={listing} /> : <BuyerForm listing={listing} />}
    </section>
  );
}

function NeighborForm({ listing }: { listing: Listing }) {
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        listingSlug: listing.slug,
        visitorType: "neighbor",
        fullName: form.get("fullName"),
        email: form.get("email"),
        streetAddress: form.get("streetAddress"),
        phone: form.get("phone"),
        notifySold: form.get("notifySold") === "on",
        notifyNearby: form.get("notifyNearby") === "on",
        wantValuation: form.get("wantValuation") === "on",
        company: form.get("company"),
      }),
    });
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setStatus("error");
      setError(data.error || "Something went wrong. Please try again.");
      return;
    }
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="rounded-3xl border border-line bg-card p-6">
        <h3 className="serif text-2xl text-charcoal">Thank you. I have your note.</h3>
        <p className="mt-3 leading-7 text-muted">
          I&apos;ll keep this simple: if you asked for the sale price or nearby updates, I&apos;ll
          send those when I have them. No spam.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-line bg-card p-5 sm:p-6">
      <p className="leading-7 text-ink">{listing.neighborIntro}</p>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Full name</span>
        <input className="field" name="fullName" autoComplete="name" required />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Email</span>
        <input className="field" name="email" type="email" autoComplete="email" required />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Street address</span>
        <input className="field" name="streetAddress" autoComplete="street-address" required />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Phone (optional)</span>
        <input className="field" name="phone" type="tel" autoComplete="tel" />
      </label>
      <label className="check">
        <input type="checkbox" name="notifySold" defaultChecked />
        <span>Notify me when {listing.addressLine} sells (final sale price)</span>
      </label>
      <label className="check">
        <input type="checkbox" name="notifyNearby" defaultChecked />
        <span>Send me a heads-up when nearby homes hit the market</span>
      </label>
      <label className="check">
        <input type="checkbox" name="wantValuation" />
        <span>I&apos;d also like a straightforward value estimate for my home</span>
      </label>
      <input className="hidden" name="company" tabIndex={-1} autoComplete="off" />
      {status === "error" ? <p className="text-sm text-red-700">{error}</p> : null}
      <button className="btn btn-gold w-full" type="submit" disabled={status === "saving"}>
        {status === "saving" ? "Sending..." : "Send my neighborhood request"}
      </button>
    </form>
  );
}

function BuyerForm({ listing }: { listing: Listing }) {
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        listingSlug: listing.slug,
        visitorType: "buyer",
        fullName: form.get("fullName"),
        email: form.get("email"),
        phone: form.get("phone"),
        preferredTime: form.get("preferredTime"),
        notes: form.get("notes"),
        company: form.get("company"),
      }),
    });
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setStatus("error");
      setError(data.error || "Something went wrong. Please try again.");
      return;
    }
    setStatus("done");
  }

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-line bg-card p-5 sm:p-6">
        <h3 className="serif text-2xl text-charcoal">Request a showing</h3>
        <p className="mt-2 leading-7 text-muted">{listing.showingNote} Tell me what works for you.</p>
        {status === "done" ? (
          <p className="mt-4 leading-7">
            Thank you. I have your showing request and will follow up to confirm a time.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-4 space-y-4">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold">Full name</span>
              <input className="field" name="fullName" autoComplete="name" required />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold">Email</span>
              <input className="field" name="email" type="email" autoComplete="email" required />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold">Phone</span>
              <input className="field" name="phone" type="tel" autoComplete="tel" required />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold">Preferred day / time (optional)</span>
              <input className="field" name="preferredTime" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold">Notes / questions (optional)</span>
              <textarea className="field min-h-28" name="notes" />
            </label>
            <input className="hidden" name="company" tabIndex={-1} autoComplete="off" />
            {status === "error" ? <p className="text-sm text-red-700">{error}</p> : null}
            <button className="btn btn-gold w-full" type="submit" disabled={status === "saving"}>
              {status === "saving" ? "Sending..." : "Request a showing"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
