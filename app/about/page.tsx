import type { Metadata } from "next";
import { Braces, Database, GraduationCap, Layers3, ShieldCheck, Workflow } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Cognify Digital's founder-led approach to websites, bespoke software, CRM systems and automation in Oldham, Greater Manchester.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Cognify Digital",
    description:
      "A founder-led digital development practice focused on clear thinking, capable technology and maintainable delivery.",
    url: "/about",
  },
};

const principles = [
  {
    title: "Understand before building",
    copy: "Start with the business, users, evidence and constraints so technology answers the right problem.",
  },
  {
    title: "Make complexity usable",
    copy: "Turn technical depth into interfaces and workflows that feel clear to the people relying on them.",
  },
  {
    title: "Leave a strong foundation",
    copy: "Build for accessibility, security and maintainability so the solution can evolve without losing clarity.",
  },
] as const;

const capabilities = [
  { label: "Next.js, React & TypeScript", icon: Braces },
  { label: "Data & CRM architecture", icon: Database },
  { label: "API integration & automation", icon: Workflow },
  { label: "Accessible interface systems", icon: Layers3 },
  { label: "Secure server-side delivery", icon: ShieldCheck },
] as const;

const approach = [
  ["Discovery", "Map the problem, people, current process and evidence."],
  ["Strategy", "Prioritise outcomes, scope and technical boundaries."],
  ["Design", "Shape accessible journeys and a coherent interface system."],
  ["Development", "Build, review and test in deployable increments."],
  ["Launch", "Validate production, document ownership and learn from use."],
] as const;

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="shell relative">
          <p className="eyebrow">About Cognify Digital</p>
          <h1 className="page-title max-w-5xl">Technology with a clear reason to exist.</h1>
          <p className="page-lead">
            Founded by Sarah Collins, Cognify Digital is a development practice in Oldham, Greater Manchester, creating websites, software and business systems around the way organisations actually work.
          </p>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-white/[0.018]">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="Founder story"
              title={<>Curiosity, craft and <span className="text-gradient">commercial purpose.</span></>}
            />
          </Reveal>
          <Reveal delay={0.08} className="space-y-6 text-base leading-8 text-violet-100/65 sm:text-lg">
            <p>
              Cognify Digital is built on a simple principle: the solution should fit the business, not force the business into somebody else&apos;s template. That means asking careful questions before choosing a platform, designing around real tasks and treating maintainability as part of the experience.
            </p>
            <p>
              The work brings product thinking, interface design and full-stack development into one joined-up process. The aim is not technology for its own sake, but technology that makes information clearer, work more manageable and the next opportunity easier to act on.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="Business philosophy"
            title={<>Solutions built around <span className="text-gradient">your business.</span></>}
            intro="Every engagement is shaped by the same three working principles."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.06}>
                <article className="card-hover h-full rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                  <span className="text-sm font-semibold text-violet-400">0{index + 1}</span>
                  <h2 className="mt-8 font-display text-2xl font-semibold tracking-tight text-white">{principle.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-violet-100/60">{principle.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-[#0d0b12]">
        <div className="shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch">
          <Reveal className="chrome-border glass-panel rounded-[2rem] p-7 sm:p-9">
            <div className="grid size-14 place-items-center rounded-2xl border border-violet-300/30 bg-violet-400/10 text-violet-200">
              <GraduationCap className="size-7" aria-hidden="true" />
            </div>
            <p className="mt-8 text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">Qualification</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white">
              Level 5 Diploma in Web Application Development
            </h2>
            <p className="mt-4 text-base leading-7 text-violet-100/60">Code Institute</p>
          </Reveal>
          <Reveal delay={0.08} className="rounded-[2rem] border border-white/10 bg-white/[0.025] p-7 sm:p-9">
            <p className="eyebrow">Technical focus</p>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white">From interface to infrastructure.</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {capabilities.map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-sm font-medium text-violet-100/75">
                  <Icon className="size-5 shrink-0 text-violet-300" aria-hidden="true" />
                  {label}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="Development approach"
            title={<>A visible path from <span className="text-gradient">question to launch.</span></>}
            intro="Each stage produces something concrete to review, reducing surprises and keeping decisions connected to the original goal."
          />
          <ol className="mt-12 grid gap-3">
            {approach.map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.04}>
                <li className="grid gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:grid-cols-[4rem_0.45fr_1fr] sm:items-center sm:p-6">
                  <span className="font-display text-lg font-semibold text-violet-400">0{index + 1}</span>
                  <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
                  <p className="text-sm leading-7 text-violet-100/55">{copy}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="shell">
          <div className="relative overflow-hidden rounded-[2rem] border border-violet-300/20 bg-violet-500 p-7 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="absolute -right-20 -bottom-40 size-96 rounded-full bg-white/15 blur-[80px]" aria-hidden="true" />
            <div className="relative max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-violet-100 uppercase">Start a conversation</p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Bring the problem. We&apos;ll help shape the right next step.</h2>
            </div>
            <ButtonLink href="/contact" className="relative mt-7 bg-white text-[#100e16] shadow-none hover:bg-violet-100 lg:mt-0">Get a Quote</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
