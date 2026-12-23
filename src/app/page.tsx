import Link from "next/link";
import { agent } from "@/lib/agent";
import { formatPrice, getActiveListings } from "@/lib/listings";

export default function HomePage() {
  const active = getActiveListings();
  const featured = active[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">
        Current listings
      </p>
      <h1 className="serif mt-3 max-w-2xl text-4xl leading-tight text-charcoal sm:text-5xl">
        Homes I have on the market in Middle Tennessee
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        I&apos;m {agent.name} with {agent.brokerage}. If you scanned a postcard or yard sign, you
        can open the listing below. Neighbors and buyers both have a simple way to reach me.
      </p>

      {featured ? (
        <Link
          href={`/listings/${featured.slug}`}
          className="mt-8 block overflow-hidden rounded-3xl border border-line bg-card shadow-sm"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={featured.heroPhoto}
            alt={featured.fullAddress}
            className="aspect-[3/2] w-full object-cover"
          />
          <div className="space-y-3 p-5 sm:p-7">
            <p className="text-sm font-semibold text-gold-deep">{featured.statusLabel}</p>
            <h2 className="serif text-3xl text-charcoal">{featured.addressLine}</h2>
            <p className="text-muted">
              {featured.community} · {featured.cityStateZip}
            </p>
            <p className="serif text-3xl text-charcoal">{formatPrice(featured.listPrice)}</p>
            <p className="text-muted">
              {featured.bedrooms} bed · {featured.bathsFull} bath · {featured.sqft.toLocaleString()}{" "}
              sq ft · MLS #{featured.mlsNumber}
            </p>
            <span className="btn btn-gold mt-2">View this listing</span>
          </div>
        </Link>
      ) : (
        <p className="mt-8 rounded-2xl border border-line bg-card p-6">
          I don&apos;t have an active listing up right now. Call or email and I&apos;ll help you
          from there.
        </p>
      )}
    </div>
  );
}
