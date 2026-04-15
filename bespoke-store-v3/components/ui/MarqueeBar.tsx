import { MARQUEE_ITEMS } from "@/lib/mockData";

export default function MarqueeBar() {
  // Duplicate items for seamless loop
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="bg-surface-container-high overflow-hidden py-5">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-4 text-[10px] font-label uppercase tracking-[0.3em] text-primary/50 px-6"
          >
            {item}
            <span className="w-1 h-1 bg-secondary rounded-full shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
