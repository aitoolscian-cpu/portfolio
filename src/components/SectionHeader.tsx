interface Props {
  kicker: string;
  title: string;
  lead?: string;
  id?: string;
}

/** Broadcast lower-third: accent rail, mono kicker, display title. */
export function SectionHeader({ kicker, title, lead, id }: Props) {
  return (
    <header className="mb-10 sm:mb-12">
      <p className="kicker mb-3">{kicker}</p>
      <h2 id={id} className="rail text-[clamp(1.75rem,4.2vw,2.75rem)] font-bold uppercase leading-[1.02] tracking-[-0.015em]">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{lead}</p>}
    </header>
  );
}
