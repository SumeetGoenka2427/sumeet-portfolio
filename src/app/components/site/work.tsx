"use client";

import { useEffect, useRef, useState } from "react";
import data from "../../../../public/data/work-data.json";
import SectionHead from "./section-head";
import { getImgPath } from "@/utils/image";

interface Project {
  slug: string;
  client: string;
  title: string;
  description: string;
  category?: string;
  tech?: string;
  liveUrl?: string;
  confidential?: boolean;
  featured?: boolean;
}

const projects = data.workData as Project[];
const CATEGORIES = ["All", "Client Websites", "Products", "Enterprise"];

// Screenshots live in public/images/work/<slug>.jpg (1280x800). Missing ones fall back to a branded panel.
const shot = (slug: string) => getImgPath(`/images/work/${slug}.jpg`);
const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function Preview({ p }: { p: Project }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  // The image can fail before React hydrates, so onError never fires; check once on mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-2 border border-line">
      {p.liveUrl && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={shot(p.slug)}
          alt={`${p.client} website`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-ink-2 via-[#1d1410] to-ink-2">
          <span className="serif text-4xl text-white/80">{p.client.split(/[ ,]/)[0]}</span>
          <span className="text-xs uppercase tracking-[0.2em] text-white/40">
            {p.confidential ? "Under NDA · demo on request" : host(p.liveUrl ?? "")}
          </span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
      {p.liveUrl && (
        <span className="absolute top-3 right-3 w-11 h-11 rounded-full bg-white text-black flex items-center justify-center text-lg scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition duration-500">
          ↗
        </span>
      )}
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="py-24 md:py-36">
      <div className="container">
        <SectionHead
          eyebrow="Selected work"
          title="Real sites,"
          accent="live today."
          text="Client websites, SaaS products I co-build and enterprise systems. Click any card to open the live site."
        />

        <div className="reveal flex flex-wrap gap-2 mb-12">
          {CATEGORIES.map((c) => {
            const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  active === c ? "bg-white text-black" : "glass text-white/70 hover:text-white"
                }`}
              >
                {c} <span className="opacity-50 ml-1">{count}</span>
              </button>
            );
          })}
        </div>

        <div key={active} className="grid md:grid-cols-2 gap-x-8 gap-y-14">
          {visible.map((p, n) => {
            const Tag = p.liveUrl ? "a" : "div";
            return (
              <Tag
                key={p.title}
                {...(p.liveUrl ? { href: p.liveUrl, target: "_blank", rel: "noopener noreferrer" } : {})}
                className="reveal group block"
                style={{ ["--d" as string]: `${(n % 2) * 120}ms` }}
              >
                <Preview p={p} />
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-white/40 mb-1.5">
                      {p.client} · {p.category}
                    </p>
                    <h3 className="text-xl md:text-2xl font-medium group-hover:text-accent transition">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-white/55 leading-relaxed">{p.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech?.split(",").slice(0, 3).map((t) => (
                    <span key={t} className="text-xs px-3 py-1 rounded-full border border-line text-white/50">
                      {t.trim()}
                    </span>
                  ))}
                </div>
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
