"use client";

import { useEffect, useState } from "react";
import { WHATSAPP } from "./data";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "process", label: "Process" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = "";
      for (const l of LINKS) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = l.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <nav
        className={`mx-auto max-w-3xl flex items-center justify-between gap-4 rounded-full pl-5 pr-2 py-2 transition-all duration-500 ${
          scrolled ? "glass shadow-2xl shadow-black/40" : "border border-transparent"
        }`}
      >
        <a href="#top" className="font-semibold tracking-tight text-white">
          sumeet<span className="text-accent">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-1 text-sm">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`px-3.5 py-2 rounded-full transition ${
                  active === l.id ? "bg-white/10 text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex px-4 py-2 rounded-full bg-white text-black text-sm font-medium hover:bg-accent hover:text-white transition"
          >
            Let&apos;s talk
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="md:hidden w-10 h-10 rounded-full glass flex flex-col items-center justify-center gap-1.5"
          >
            <span className={`h-px w-4 bg-white transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-4 bg-white transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden mx-auto max-w-3xl mt-2 glass rounded-3xl p-3 fade-in">
          {[...LINKS, { id: "contact", label: "Contact" }].map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-2xl text-lg text-white/80 hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
