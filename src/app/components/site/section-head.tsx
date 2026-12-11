export default function SectionHead({
  eyebrow,
  title,
  accent,
  text,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  text?: string;
}) {
  return (
    <div className="mb-14 md:mb-20 grid md:grid-cols-[1fr_auto] gap-6 items-end">
      <div>
        <p className="reveal text-sm uppercase tracking-[0.2em] text-accent mb-4">{eyebrow}</p>
        <h2 className="reveal text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02]" style={{ ["--d" as string]: "80ms" }}>
          {title} <span className="serif text-gradient">{accent}</span>
        </h2>
      </div>
      {text && (
        <p className="reveal max-w-sm text-white/55 md:text-right" style={{ ["--d" as string]: "160ms" }}>
          {text}
        </p>
      )}
    </div>
  );
}
