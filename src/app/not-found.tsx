import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="serif text-4xl text-charcoal">That page is not here</h1>
      <p className="mt-4 leading-7 text-muted">
        The listing link may have changed. You can go back to the current listings.
      </p>
      <Link className="btn btn-gold mt-6" href="/">
        Current listings
      </Link>
    </div>
  );
}
