"use client";

import { getDataPath } from "@/utils/image";
import { useEffect, useMemo, useState } from "react";

interface Project {
  client: string;
  title: string;
  description: string;
  category?: string;
  tech?: string;
  liveUrl?: string;
  confidential?: boolean;
  featured?: boolean;
}

const CATEGORIES = ["All", "Client Websites", "Products", "Enterprise"];

const screenshot = (url: string) =>
  `https://image.thum.io/get/width/1200/crop/750/noanimate/${url}`;

const hostOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const Preview = ({ project }: { project: Project }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-t-xl border-b border-black/10 bg-neutral-100">
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-neutral-200/70">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-3 flex-1 truncate rounded bg-white/80 px-2 py-0.5 text-[11px] text-black/50">
          {project.liveUrl ? hostOf(project.liveUrl) : "private-dashboard"}
        </span>
      </div>

      <div className="aspect-[16/10] overflow-hidden">
        {project.liveUrl && !failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={screenshot(project.liveUrl)}
            alt={`${project.client} website preview`}
            loading="lazy"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-neutral-900 to-neutral-700 text-white">
            <span className="text-3xl font-bold">{project.client.split(/[ ,]/)[0]}</span>
            <span className="text-xs uppercase tracking-widest text-white/60">
              {project.confidential ? "Under NDA" : "Preview unavailable"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

const LatestWork = () => {
  const [workData, setWorkData] = useState<Project[]>([]);
  const [active, setActive] = useState("All");

  useEffect(() => {
    fetch(getDataPath("/data/work-data.json"))
      .then((res) => res.json())
      .then((data) => setWorkData(data?.workData || []))
      .catch((error) => console.error("Error fetching work data:", error));
  }, []);

  const visible = useMemo(
    () => (active === "All" ? workData : workData.filter((p) => p.category === active)),
    [workData, active]
  );

  const liveCount = workData.filter((p) => p.liveUrl).length;

  return (
    <section id="projects" className="py-16 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-7 mb-10">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-black">Selected Work</h2>
            <p className="mt-3 text-black/60 max-w-xl">
              {liveCount} live websites and products you can open right now, plus enterprise
              systems built under NDA.
            </p>
          </div>
          <p className="text-xl text-black/40 font-mono">
            ( {String(workData.length).padStart(2, "0")} )
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All" ? workData.length : workData.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                  active === cat
                    ? "bg-black text-white border-black"
                    : "border-black/15 text-black/70 hover:border-black"
                }`}
              >
                {cat} <span className="opacity-50">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {visible.map((project) => {
            const Wrapper = project.liveUrl ? "a" : "div";
            return (
              <Wrapper
                key={project.title}
                {...(project.liveUrl
                  ? { href: project.liveUrl, target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex flex-col rounded-xl border border-black/10 bg-white overflow-hidden transition hover:-translate-y-1 hover:shadow-xl hover:border-black/20"
              >
                <Preview project={project} />

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-xs uppercase tracking-wide text-black/40">
                      {project.client}
                    </p>
                    {project.featured && (
                      <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-black text-white">
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-black mb-3">{project.title}</h3>
                  <p className="text-black/70 mb-5 flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech?.split(",").slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-full bg-black/5 text-black/60"
                      >
                        {tech.trim()}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-black/10 text-sm font-medium">
                    {project.liveUrl ? (
                      <span className="text-black group-hover:underline">Visit live site ↗</span>
                    ) : (
                      <span className="text-black/40">Confidential, demo on request</span>
                    )}
                  </div>
                </div>
              </Wrapper>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-black text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold">Need a website like these?</h3>
            <p className="text-white/60 mt-2">
              Tell me about your business and I&apos;ll reply with a plan and a quote.
            </p>
          </div>
          <a
            href={`https://wa.me/917014700834?text=${encodeURIComponent(
              "Hi Sumeet, I saw your work and want a website for my business."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-lg bg-white text-black font-medium hover:bg-white/90 transition whitespace-nowrap"
          >
            Start a project on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default LatestWork;
