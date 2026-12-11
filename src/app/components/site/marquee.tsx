import { STACK } from "./data";

export default function Marquee() {
  const items = [...STACK, ...STACK];
  return (
    <div className="marquee-wrap relative border-y border-line py-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="marquee">
        {items.map((s, n) => (
          <span key={n} className="flex items-center gap-8 pr-8 text-2xl md:text-3xl font-medium text-white/30 whitespace-nowrap">
            {s}
            <span className="text-accent text-xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
