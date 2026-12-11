"use client";

import { getDataPath } from "@/utils/image";
import { useEffect, useState } from "react";

const SKILL_GROUPS: { label: string; items: string[]; primary?: string[] }[] = [
  { label: "Backend", items: ["PHP", "Laravel", "Node.js", "Express.js", "REST APIs"], primary: ["PHP", "Laravel"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Responsive UI"] },
  { label: "AI Integration", items: ["Chatbots", "OpenAI / Claude APIs", "AI content tools", "Workflow automation"] },
  { label: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "Query optimization"] },
  { label: "Cloud & DevOps", items: ["AWS", "Docker", "Git / GitHub", "Vercel", "Linux servers"] },
  { label: "Integrations", items: ["Payment gateways", "SMS", "Email", "WhatsApp"] },
];

const SkillsPanel = () => (
  <div>
    <p className="text-sm uppercase tracking-wide text-black/50 mb-5">Tech Stack</p>
    <div className="space-y-6">
      {SKILL_GROUPS.map((group) => (
        <div key={group.label}>
          <p className="text-sm font-medium text-black mb-2 flex items-center gap-2">
            {group.label}
            {group.label === "AI Integration" && (
              <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white">
                New
              </span>
            )}
          </p>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className={`text-sm px-3 py-1.5 rounded-full border ${
                  group.primary?.includes(item)
                    ? "bg-black text-white border-black"
                    : "border-black/10 text-black/70"
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
    <p className="mt-6 text-sm text-black/50">
      Core strength in PHP &amp; Laravel. Comfortable working independently or alongside existing teams.
    </p>
  </div>
);

const EducationSkills = () => {
  const [educationData, setEducationData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setEducationData(data?.educationData);
      } catch (error) {
        console.error("Error fetching education data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section id="skills">
      <div className="border-t border-black/10">
        <div className="container py-16 md:py-32">

          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-black/20 pb-7 mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-black">
              Skills & Background
            </h2>
            <p className="text-xl text-black/40 font-mono">( 03 )</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Background */}
            <div>
              <p className="text-sm uppercase tracking-wide text-black/50 mb-5">
                Background
              </p>

              <div className="space-y-4">
                {educationData?.education?.map(
                  (item: any, index: number) => (
                    <div key={index}>
                      <h5 className="text-lg font-medium text-black">
                        {item.title}
                      </h5>
                      <p className="text-black/60">
                        {item.description}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            <SkillsPanel />

          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;
