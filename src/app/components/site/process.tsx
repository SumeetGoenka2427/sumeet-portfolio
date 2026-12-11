import { PROCESS } from "./data";
import SectionHead from "./section-head";

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-36 border-t border-line">
      <div className="container">
        <SectionHead
          eyebrow="How I work"
          title="Simple process,"
          accent="no surprises."
          text="Most business websites go live in 1–3 weeks. Larger apps are planned in clear milestones."
        />
        <ol className="grid md:grid-cols-4 gap-4">
          {PROCESS.map((s, n) => (
            <li
              key={s.title}
              className="reveal spot relative rounded-3xl border border-line p-7 bg-ink-2/40"
              style={{ ["--d" as string]: `${n * 100}ms` }}
            >
              <span className="text-6xl font-semibold text-white/[0.07] absolute top-4 right-6">
                {n + 1}
              </span>
              <span className="block w-3 h-3 rounded-full bg-accent mb-10 shadow-[0_0_20px] shadow-accent" />
              <h3 className="text-xl font-medium mb-2">{s.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
