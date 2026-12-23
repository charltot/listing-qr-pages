import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LeadForms } from "@/components/LeadForms";
import { PhotoGallery } from "@/components/PhotoGallery";
import { formatPrice, getListing, listings } from "@/lib/listings";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return listings.map((listing) => ({ slug: listing.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) return { title: "Listing not found" };
  return {
    title: `${listing.fullAddress} · Troy Charlton`,
    description: `${listing.statusLabel}. ${listing.bedrooms} bed, ${listing.bathsFull} bath home in ${listing.community}.`,
  };
}

export default async function ListingPage({ params }: Props) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();

  return (
    <article className="mx-auto max-w-5xl px-4 py-6">
      <header className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="overflow-hidden rounded-3xl bg-charcoal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={listing.heroPhoto}
            alt={`Front of ${listing.fullAddress}`}
            className="aspect-[3/2] max-h-[42vh] w-full object-cover lg:max-h-none"
          />
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-gold-deep">{listing.statusLabel}</p>
          <h1 className="serif text-4xl leading-tight text-charcoal">{listing.addressLine}</h1>
          <p className="text-lg text-muted">
            {listing.community} · {listing.cityStateZip}
          </p>
          <p className="serif text-4xl text-charcoal">{formatPrice(listing.listPrice)}</p>
          <p className="text-sm text-muted">MLS #{listing.mlsNumber}</p>
          <dl className="grid grid-cols-2 gap-3 pt-2">
            {listing.specs.map((spec) => (
              <div key={spec.label} className="rounded-2xl border border-line bg-card px-4 py-3">
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">{spec.label}</dt>
                <dd className="mt-1 font-semibold text-charcoal">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="mt-10">
        <LeadForms listing={listing} />
      </div>

      <section className="mt-12 space-y-4">
        <h2 className="serif text-3xl text-charcoal">What stands out</h2>
        <ul className="space-y-3">
          {listing.highlights.map((highlight) => (
            <li key={highlight} className="rounded-2xl border border-line bg-card p-4 leading-7">
              {highlight}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12">
        <PhotoGallery photos={listing.photos} />
      </div>

      <section className="mt-12 space-y-4">
        <h2 className="serif text-3xl text-charcoal">Video tour</h2>
        <div className="overflow-hidden rounded-3xl bg-charcoal">
          <iframe
            className="aspect-video w-full"
            src={`https://www.youtube-nocookie.com/embed/${listing.videoYoutubeId}`}
            title={`Video tour of ${listing.fullAddress}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <a className="inline-block underline decoration-gold underline-offset-4" href={listing.videoUrl}>
          Watch on YouTube
        </a>
      </section>
    </article>
  );
}
