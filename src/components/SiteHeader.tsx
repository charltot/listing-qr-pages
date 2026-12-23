import Link from "next/link";
import { agent } from "@/lib/agent";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="min-w-0">
          <p className="serif text-lg leading-tight text-charcoal">{agent.name}</p>
          <p className="text-sm text-muted">
            {agent.brokerage} · {agent.market}
          </p>
        </Link>
        <a className="btn btn-dark shrink-0 px-4 text-sm" href={`tel:${agent.phoneTel}`}>
          Call {agent.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
