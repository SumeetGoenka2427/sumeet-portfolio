"use client";

import { useEffect, useRef, useState } from "react";
import SectionHead from "./section-head";

const STEPS = [
  {
    when: "May 2026 – Present",
    role: "Co-founder",
    org: "CodeQuackers",
    text: "Building SaaS products (PowerTrack, BizzQ, AquaTrack, BullionHub), client websites, and a multi-tenant CRM and email marketing platform serving 30+ tenant databases, with AI-powered moderation.",
    current: true,
  },
  {
    when: "May 2022 – Apr 2026",
    role: "Backend Developer",
    org: "QDegrees Services",
    text: "Lead developer on Survey CXM: 10+ enterprise deployments at 99.9% uptime, 40–50% faster APIs with Redis, and 25% higher response rates through Twilio and WhatsApp automation.",
  },
  {
    when: "Oct 2021 – Apr 2022",
    role: "PHP Intern",
    org: "QDegrees Services",
    text: "Started on production Laravel apps: role-based access, secure authentication and REST API integrations.",
  },
];

export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const [fill, setFill] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setFill(Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="journey" className="py-24 md:py-36 border-t border-line">
      <div className="container">
        <SectionHead
          eyebrow="Journey"
          title="From intern to"
          accent="SaaS builder."
          text="4.5+ years shipping production software, from enterprise platforms to our own SaaS products."
        />

        <ol ref={ref} className="relative md:max-w-4xl md:mx-auto">
          <span className="absolute left-0 md:left-1/2 top-2 bottom-2 w-px bg-line" />
          <span
            className="absolute left-0 md:left-1/2 top-2 w-px bg-gradient-to-b from-accent to-accent-2 origin-top"
            style={{ height: "calc(100% - 1rem)", transform: `scaleY(${fill})` }}
          />
          {STEPS.map((s, n) => (
            <li
              key={s.role + s.when}
              className="reveal relative pl-10 md:pl-0 pb-14 last:pb-0 md:grid md:grid-cols-2 md:gap-16"
            >
              <span
                className={`absolute left-0 md:left-1/2 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full border-2 ${
                  s.current ? "bg-accent border-accent shadow-[0_0_20px] shadow-accent" : "bg-ink border-white/30"
                }`}
              />
              <div className={n % 2 ? "md:col-start-2" : "md:text-right"}>
                <p className="text-sm font-mono text-accent mb-2">{s.when}</p>
                <h3 className="text-2xl font-medium">{s.role}</h3>
                <p className="text-white/40 mb-3">{s.org}</p>
                <p className="text-white/55 leading-relaxed">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
