import { SERVICES } from "./data";
import SectionHead from "./section-head";

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-36 border-t border-line">
      <div className="container">
        <SectionHead
          eyebrow="Services"
          title="What I can"
          accent="build for you."
          text="From a one-page site to a full product. One developer, start to finish, no agency overhead."
        />

        <div className="grid md:grid-cols-2 gap-4">
          {SERVICES.map((s, n) => (
            <div
              key={s.no}
              className="reveal spot group rounded-3xl border border-line bg-ink-2/60 p-8 md:p-10 hover:border-white/20 transition"
              style={{ ["--d" as string]: `${(n % 2) * 120}ms` }}
            >
              <div className="flex items-center justify-between mb-14">
                <span className="font-mono text-sm text-white/40">{s.no}</span>
                <span className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-white/60 group-hover:bg-accent group-hover:border-accent group-hover:text-white group-hover:rotate-45 transition duration-500">
                  ↗
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-medium mb-3">{s.title}</h3>
              <p className="text-white/55 leading-relaxed mb-6">{s.text}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/60">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
