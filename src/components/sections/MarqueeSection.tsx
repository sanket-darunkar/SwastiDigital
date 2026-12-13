interface MarqueeSectionProps {
  items: string[];
  speed?: "slow" | "normal" | "fast";
  reverse?: boolean;
  accent?: boolean;
}

export default function MarqueeSection({
  items,
  speed = "normal",
  reverse = false,
  accent = false,
}: MarqueeSectionProps) {
  const duration = speed === "slow" ? "40s" : speed === "fast" ? "18s" : "28s";

  // Duplicate items for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden py-4" aria-hidden="true">
      <div
        className="flex gap-8 w-max"
        style={{
          animation: `marqueeScroll ${duration} linear infinite ${reverse ? "reverse" : ""}`,
        }}
      >
        {doubled.map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-8 shrink-0 ${
              accent ? "text-accent" : "text-white/25"
            }`}
          >
            <span className="text-xs font-bold tracking-[0.25em] uppercase whitespace-nowrap">
              {item}
            </span>
            <span className={`text-${accent ? "accent/50" : "white/15"}`}>✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
