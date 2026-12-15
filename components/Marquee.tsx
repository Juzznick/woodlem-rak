export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line bg-white py-5">
      <div className="flex w-max animate-marquee items-center whitespace-nowrap hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span key={i} aria-hidden={i >= items.length} className="flex items-center text-[13px] font-semibold uppercase tracking-[0.2em] text-ink/70">
            <span className="px-8">{item}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
