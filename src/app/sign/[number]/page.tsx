import Link from "next/link";
import { redirect } from "next/navigation";
import { agent } from "@/lib/agent";
import { resolveSign } from "@/lib/signs";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ number: string }> };

export default async function SignPage({ params }: Props) {
  const { number } = await params;
  const signNumber = Number(number);
  const slug = Number.isInteger(signNumber) ? await resolveSign(signNumber) : null;
  if (slug) redirect(`/listings/${slug}`);

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="serif text-4xl text-charcoal">This yard sign is between listings</h1>
      <p className="mt-4 leading-7 text-muted">
        The QR code still works. I just have not assigned this sign to a home right now. Call or
        email and I will help you from here.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a className="btn btn-gold" href={`tel:${agent.phoneTel}`}>
          Call {agent.phoneDisplay}
        </a>
        <Link className="btn btn-ghost" href="/">
          See current listings
        </Link>
      </div>
    </div>
  );
}
