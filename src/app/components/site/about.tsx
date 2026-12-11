import Image from "next/image";
import { getImgPath } from "@/utils/image";

const TOOLS = [
  { group: "Core", items: ["PHP", "Laravel", "MySQL", "Redis", "REST APIs"] },
  { group: "Also", items: ["React", "Next.js", "Node.js", "Express.js", "PostgreSQL"] },
  { group: "AI", items: ["AI moderation", "AI text generation", "Chatbots", "Automation"] },
  { group: "Cloud", items: ["AWS", "Docker", "GitHub Actions", "Grafana"] },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-36 border-t border-line">
      <div className="container grid lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-20 items-center">
        <div className="reveal relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 bg-gradient-to-tr from-accent/40 to-accent-2/10 blur-3xl rounded-full" />
          <div className="relative rounded-[2rem] overflow-hidden border border-line bg-gradient-to-b from-ink-2 to-[#1c120d]">
            <Image
              src={getImgPath("/images/home/banner/banner-img.png")}
              alt="Sumeet Goenka"
              width={685}
              height={650}
              className="w-full h-auto"
            />
          </div>
          <div className="absolute -bottom-5 -right-3 md:-right-8 glass rounded-2xl px-5 py-4">
            <p className="text-xs text-white/50">Based in</p>
            <p className="font-medium">Jaipur, Rajasthan 🇮🇳</p>
          </div>
        </div>

        <div>
          <p className="reveal text-sm uppercase tracking-[0.2em] text-accent mb-4">About me</p>
          <h2 className="reveal text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-8" style={{ ["--d" as string]: "80ms" }}>
            A developer who thinks like a <span className="serif text-gradient">business owner.</span>
          </h2>
          <div className="space-y-5 text-lg text-white/60 leading-relaxed">
            <p className="reveal" style={{ ["--d" as string]: "160ms" }}>
              I&apos;ve spent 4.5+ years building multi-tenant SaaS platforms, CRMs and APIs in PHP and
              Laravel, including survey platforms used by NPCI, Federal Bank and BlueDart.
            </p>
            <p className="reveal" style={{ ["--d" as string]: "190ms" }}>
              Today I&apos;m co-founder of CodeQuackers, where that same engineering goes into our SaaS
              products and the websites we build for businesses.
            </p>
            <p className="reveal" style={{ ["--d" as string]: "220ms" }}>
              You work directly with me: clear updates, honest timelines and a site that stays easy to
              manage after launch.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {TOOLS.map((t, n) => (
              <div key={t.group} className="reveal flex items-center gap-4" style={{ ["--d" as string]: `${280 + n * 60}ms` }}>
                <span className="w-12 text-sm text-white/40">{t.group}</span>
                <div className="flex flex-wrap gap-2">
                  {t.items.map((i) => (
                    <span
                      key={i}
                      className={`text-sm px-3.5 py-1.5 rounded-full ${
                        t.group === "Core" ? "bg-white text-black" : "border border-line text-white/70"
                      }`}
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="reveal mt-10 text-sm text-white/40">
            MCA, Chandigarh University (2025) · BCA, Mahaveer College of Commerce (2021) · Google IT
            Automation with Python
          </p>
        </div>
      </div>
    </section>
  );
}
