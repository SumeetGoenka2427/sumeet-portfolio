"use client";

import { useEffect, useState } from "react";
import { WHATSAPP } from "./data";

const WORDS = ["websites", "online stores", "web apps", "AI tools"];
const HEADLINE = "I build".split(" ");

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-16">
      {/* Background */}
      <div className="absolute inset-0 grid-bg" />
      <div className="aurora w-[520px] h-[520px] bg-accent -top-40 -left-32" />
      <div
        className="aurora w-[460px] h-[460px] bg-accent-2 top-1/3 -right-40"
        style={{ animationDelay: "-6s", opacity: 0.3 }}
      />
      <div
        className="aurora w-[380px] h-[380px] bg-fuchsia-600 bottom-[-180px] left-1/3"
        style={{ animationDelay: "-12s", opacity: 0.25 }}
      />

      <div className="container relative">
        <div className="fade-in inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm text-white/80 mb-8">
          <span className="pulse-dot w-2 h-2 rounded-full bg-green-400" />
          Available for new projects
        </div>

        <h1 className="text-[13vw] sm:text-7xl lg:text-[7.5rem] font-semibold leading-[0.95] tracking-tight">
          <span className="rise block">
            {HEADLINE.map((w, n) => (
              <span key={w} style={{ ["--i" as string]: n }} className="mr-[0.25em]">
                {w}
              </span>
            ))}
            <span style={{ ["--i" as string]: 2 }} className="rotator serif pr-2">
              {WORDS.map((w, n) => (
                <span key={w} className={`text-gradient whitespace-nowrap ${n === i ? "on" : ""}`}>
                  {w}
                </span>
              ))}
            </span>
          </span>
          <span className="rise block text-white/40">
            <span style={{ ["--i" as string]: 3 }} className="mr-[0.25em]">that</span>
            <span style={{ ["--i" as string]: 4 }} className="mr-[0.25em]">grow</span>
            <span style={{ ["--i" as string]: 5 }}>businesses.</span>
          </span>
        </h1>

        <div className="mt-10 grid md:grid-cols-[1fr_auto] gap-10 items-end">
          <p className="fade-in max-w-xl text-lg md:text-xl text-white/60 leading-relaxed" style={{ ["--d" as string]: "700ms" }}>
            Hi, I&apos;m <span className="text-white font-medium">Sumeet Goenka</span>, a Laravel &amp;
            full stack developer from Jaipur. I build fast websites, custom web apps and SaaS products,
            backed by 4.5+ years of shipping enterprise-grade software.
          </p>

          <div className="fade-in flex flex-wrap gap-3" style={{ ["--d" as string]: "850ms" }}>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-accent text-white font-medium hover:bg-white hover:text-black transition"
            >
              Start a project
              <span className="transition group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#work"
              className="inline-flex items-center px-6 py-3.5 rounded-full glass text-white font-medium hover:bg-white/10 transition"
            >
              See my work
            </a>
          </div>
        </div>

        {/* Stats */}
        <div
          className="fade-in mt-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-line bg-line"
          style={{ ["--d" as string]: "1000ms" }}
        >
          {[
            ["4.5+", "Years building"],
            ["14+", "Projects shipped"],
            ["40–50%", "Faster APIs delivered"],
            ["99.9%", "Uptime on enterprise SaaS"],
          ].map(([n, l]) => (
            <div key={l} className="bg-ink/80 backdrop-blur px-6 py-5">
              <p className="text-2xl md:text-3xl font-semibold">{n}</p>
              <p className="text-sm text-white/50 mt-1">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
