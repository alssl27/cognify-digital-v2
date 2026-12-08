import type { Metadata } from "next";
import { Braces, Database, Gauge, Globe2, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import Link from "next/link";
import { TechnologyShowcase } from "@/components/home/technology-showcase";
import { ProcessJourney } from "@/components/home/process-journey";
import { Reveal } from "@/components/motion/reveal";
import { ChromeSceneLoader } from "@/components/three/chrome-scene-loader";
import { ButtonLink } from "@/components/ui/button-link";
import { FaqList } from "@/components/ui/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/content/projects";
import { services } from "@/lib/content/services";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const serviceIcons = [Globe2, Braces, Database, Workflow];

const faqGroups = [
  {
    title: "Working together",
    items: [
      { question: "What happens before a project is quoted?", answer: "The first conversation establishes the outcome, users, constraints, current systems and what evidence is available. A quote should follow a defined scope rather than assumptions." },
      { question: "Do you work with businesses outside Greater Manchester?", answer: "Yes. Cognify Digital is based in Oldham and works with businesses across the UK using a remote-friendly process." },
    ],
  },
  {
    title: "Technology",
    items: [
      { question: "Can you improve an existing system instead of replacing it?", answer: "Yes. Existing functionality is audited first. If an incremental change is safer and delivers the outcome, a full rebuild is not recommended unnecessarily." },
      { question: "How are accessibility and security handled?", answer: "They are treated as design and engineering requirements from the start: semantic journeys, keyboard support, validation, protected server logic, controlled data access and proportionate testing." },
    ],
  },
  {
    title: "Delivery",
    items: [
      { question: "Will the finished product be documented?", answer: "The handover should cover environments, configuration, deployment, data ownership and the practical steps needed to operate and extend the product." },
      { question: "Can integrations be promised before discovery?", answer: "No. An integration depends on the provider's API, permissions, limits and data quality. Those details are checked before functionality is committed." },
    ],
  },
];

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="relative flex min-h-[min(58rem,100dvh)] items-center overflow-hidden pt-28 pb-16">
        <div className="grid-surface pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
        <div className="pointer-events-none absolute top-20 left-[15%] size-96 rounded-full bg-violet-600/15 blur-[110px]" aria-hidden="true" />
        <div className="shell relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10 max-w-3xl">
            <Reveal>
              <p className="eyebrow">Digital products, built around you</p>
              <h1 className="mt-6 font-display text-[clamp(3.4rem,8vw,7.4rem)] leading-[0.91] font-semibold tracking-[-0.075em] text-balance text-white">
                Your vision. <span className="text-gradient">Our technology.</span> Limitless possibilities.
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-violet-100/68 sm:text-xl">
                Innovative web development and bespoke software engineered to solve problems and unlock opportunities.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/contact">Get a Quote</ButtonLink>
                <ButtonLink href="/portfolio" variant="secondary">Explore Portfolio</ButtonLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="relative mx-auto aspect-square w-full max-w-[38rem]">
            <div className="absolute inset-[8%] rounded-full border border-violet-300/10 bg-violet-400/[0.035] shadow-[0_0_140px_rgba(113,56,232,0.3)]" aria-hidden="true" />
            <ChromeSceneLoader />
            <div className="glass-panel absolute right-0 bottom-[12%] max-w-56 rounded-2xl p-4">
              <p className="text-[0.68rem] font-bold tracking-[0.18em] text-violet-300 uppercase">Core principle</p>
              <p className="mt-2 text-sm leading-6 text-white">Solutions built around your business.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-white/[0.018]">
        <div className="shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <Reveal><p className="eyebrow">How Cognify thinks</p></Reveal>
          <Reveal delay={0.08}>
            <p className="font-display text-3xl leading-tight font-medium tracking-[-0.045em] text-balance text-white sm:text-5xl">
              Technology should adapt to the business — <span className="text-violet-300">not make the business adapt to it.</span>
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-violet-100/60">That means understanding the work first, choosing technology deliberately and building only what helps people move with more clarity and confidence.</p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="The connected toolkit" title={<>The right technology, shaped into <span className="text-violet-300">one useful experience.</span></>} intro="Explore how each capability supports a different part of the business without becoming a disconnected technology exercise." /></Reveal>
          <Reveal delay={0.08}><TechnologyShowcase /></Reveal>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-[#17131f]/45">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="Services" title={<>From first impression to <span className="text-violet-300">operational advantage.</span></>} intro="Four connected disciplines, each tailored to the problem rather than sold as a fixed package." /></Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Sparkles;
              return (
                <Reveal key={service.slug} delay={index * 0.05}>
                  <Link href={`/services/${service.slug}`} className="card-hover group block h-full rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-6">
                      <div className="grid size-12 place-items-center rounded-2xl border border-violet-300/20 bg-violet-400/[0.08] text-violet-200"><Icon aria-hidden="true" /></div>
                      <span className="text-xs font-semibold text-violet-100/35">0{index + 1}</span>
                    </div>
                    <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{service.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-violet-100/58 sm:text-base">{service.summary}</p>
                    <span className="mt-7 inline-block text-sm font-semibold text-violet-300 transition group-hover:text-white">Explore service</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal><SectionHeading eyebrow="Selected work" title={<>Projects shown with <span className="text-violet-300">honest context.</span></>} intro="Concepts are labelled as concepts. Product work is described without invented outcomes, testimonials or client claims." /></Reveal>
            <ButtonLink className="shrink-0" href="/portfolio" variant="secondary">View Portfolio</ButtonLink>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.05}>
                <Link href={`/portfolio/${project.slug}`} className="card-hover group relative block min-h-72 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#17131f] p-6 sm:p-8">
                  <div className="absolute -right-10 -bottom-20 size-64 rounded-full bg-violet-600/15 blur-[65px] transition group-hover:bg-violet-500/25" aria-hidden="true" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div className="flex flex-wrap gap-2"><span className="rounded-full border border-violet-300/20 bg-violet-400/[0.08] px-3 py-1 text-xs font-semibold text-violet-200">{project.label}</span><span className="rounded-full border border-white/10 px-3 py-1 text-xs text-violet-100/45">{project.type}</span></div>
                    <div className="mt-14"><h3 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{project.name}</h3><p className="mt-4 max-w-xl text-sm leading-7 text-violet-100/58">{project.summary}</p><span className="mt-6 inline-block text-sm font-semibold text-violet-300 group-hover:text-white">Open case study</span></div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-white/[0.018]">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="Development process" title={<>Five stages. One <span className="text-violet-300">clear line of thought.</span></>} intro="Each phase reduces a different kind of risk, from solving the wrong problem to launching something the team cannot operate." /></Reveal>
          <Reveal delay={0.08}><ProcessJourney /></Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="glass-panel rounded-[2rem] p-7 sm:p-10">
            <p className="eyebrow">Founder-led delivery</p>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">Technical depth with a direct, human process.</h2>
            <p className="mt-6 text-base leading-8 text-violet-100/62">Cognify Digital is a founder-led practice. The verified qualification represented here is a Level 5 Diploma in Web Application Development from Code Institute.</p>
            <ButtonLink className="mt-8" href="/about" variant="secondary">About Cognify</ButtonLink>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Braces, title: "Modern web engineering", copy: "React, Next.js and TypeScript used within maintainable component and server architectures." },
              { icon: Database, title: "Data-aware systems", copy: "Relational data, permissions and workflows considered as product foundations, not afterthoughts." },
              { icon: ShieldCheck, title: "Secure by design", copy: "Validation, protected server logic, controlled access and safe configuration built into delivery." },
              { icon: Gauge, title: "Accessible performance", copy: "Keyboard journeys, reduced motion and lean loading decisions support a wider audience." },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-6">
                <item.icon className="size-6 text-violet-300" aria-hidden="true" />
                <h3 className="mt-7 font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-violet-100/55">{item.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-[#17131f]/45">
        <div className="shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal><SectionHeading eyebrow="Evidence over theatre" title={<>No invented praise. <span className="text-violet-300">No borrowed credibility.</span></>} intro="Until genuine testimonials or measurable client outcomes are supplied, the work is supported by transparent project context and verifiable qualifications." /></Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Verified", "Level 5 Diploma", "Web Application Development, Code Institute"],
              ["Transparent", "Concept labels", "Personal concepts are never presented as commissions"],
              ["Practical", "Case-study evidence", "Problems, decisions and intended benefits without made-up results"],
            ].map(([label, title, copy], index) => (
              <Reveal key={title} delay={index * 0.05} className="rounded-[1.5rem] border border-white/10 bg-[#100e16]/70 p-5">
                <p className="text-xs font-semibold tracking-[0.15em] text-violet-300 uppercase">{label}</p><h3 className="mt-5 font-display text-xl font-semibold text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-violet-100/52">{copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="Frequently asked questions" title={<>Useful answers before the <span className="text-violet-300">first conversation.</span></>} /></Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-3">
            {faqGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.06}>
                <h3 className="mb-5 font-display text-xl font-semibold text-white">{group.title}</h3>
                <FaqList items={group.items} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="shell">
          <Reveal className="chrome-border overflow-hidden rounded-[2.25rem] bg-[#17131f] p-7 sm:p-12 lg:p-16">
            <div className="absolute -top-28 right-0 size-96 rounded-full bg-violet-500/25 blur-[100px]" aria-hidden="true" />
            <div className="relative max-w-4xl"><p className="eyebrow">Start with the problem</p><h2 className="mt-6 font-display text-4xl leading-tight font-semibold tracking-[-0.05em] text-white sm:text-6xl">Let’s build technology that fits the way your business works.</h2><p className="mt-6 max-w-2xl text-base leading-8 text-violet-100/60">Share the outcome you need, even if the exact solution is not clear yet. The six-stage enquiry takes a few focused minutes.</p><ButtonLink className="mt-8" href="/contact">Start Your Enquiry</ButtonLink></div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
