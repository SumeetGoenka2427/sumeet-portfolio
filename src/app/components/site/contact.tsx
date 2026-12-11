import { EMAIL, GITHUB, LINKEDIN, PHONE, WHATSAPP } from "./data";

export default function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-line pt-24 md:pt-36 pb-10">
      <div className="aurora w-[600px] h-[600px] bg-accent left-1/2 -translate-x-1/2 -bottom-[420px] opacity-40" />
      <div className="container relative text-center">
        <p className="reveal text-sm uppercase tracking-[0.2em] text-accent mb-6">Got a project in mind?</p>
        <h2 className="reveal text-5xl sm:text-7xl lg:text-[8.5rem] font-semibold tracking-tight leading-[0.95]" style={{ ["--d" as string]: "80ms" }}>
          Let&apos;s build <br />
          <span className="serif text-gradient">something great.</span>
        </h2>
        <p className="reveal mt-8 text-lg text-white/55 max-w-xl mx-auto" style={{ ["--d" as string]: "160ms" }}>
          Tell me about your business. I usually reply within a few hours with ideas, a timeline and a
          quote.
        </p>

        <div className="reveal mt-10 flex flex-wrap justify-center gap-3" style={{ ["--d" as string]: "240ms" }}>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-accent text-white text-lg font-medium hover:bg-white hover:text-black transition"
          >
            Chat on WhatsApp <span className="transition group-hover:translate-x-1">→</span>
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center px-7 py-4 rounded-full glass text-lg font-medium hover:bg-white/10 transition"
          >
            {EMAIL}
          </a>
        </div>

        <div className="mt-28 pt-8 border-t border-line flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Sumeet Goenka. Built with Next.js.</p>
          <div className="flex gap-6">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">LinkedIn</a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">GitHub</a>
            <a href={`tel:+${PHONE}`} className="hover:text-white transition">+91 70147 00834</a>
            <a href="#top" className="hover:text-white transition">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
