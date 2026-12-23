import { agent } from "@/lib/agent";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-charcoal text-paper">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10">
        <p className="serif text-2xl">{agent.name}</p>
        <p className="text-paper/80">
          {agent.brokerage} · {agent.market}
        </p>
        <p>
          <a className="underline decoration-gold underline-offset-4" href={`tel:${agent.phoneTel}`}>
            {agent.phoneDisplay}
          </a>
          {" · "}
          <a className="underline decoration-gold underline-offset-4" href={`mailto:${agent.email}`}>
            {agent.email}
          </a>
        </p>
        <p className="text-sm text-paper/70">
          {agent.homesSold} · {agent.volume}
        </p>
      </div>
    </footer>
  );
}
