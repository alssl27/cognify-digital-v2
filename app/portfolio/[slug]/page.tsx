import type { Metadata } from "next";
import { Check, Info, Monitor, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/portfolio/project-visual";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { getProject, projects } from "@/lib/content/projects";
import { siteConfig } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} Case Study`,
    description: project.summary,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: {
      title: `${project.name} Case Study | Cognify Digital`,
      description: project.summary,
      url: `/portfolio/${project.slug}`,
      ...(project.image
        ? { images: [{ url: project.image, alt: project.imageAlt ?? project.name }] }
        : {}),
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: `${siteConfig.url}/portfolio/${project.slug}`,
    creator: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    genre: project.type,
    keywords: [project.industry, project.label, ...project.technologies].join(", "),
  };

  return (
    <main id="main-content">
      <section className="page-hero pb-12 sm:pb-16">
        <div className="grid-surface pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <Link href="/portfolio" className="text-sm font-semibold text-violet-300 transition hover:text-white">
              Return to portfolio
            </Link>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full border border-violet-300/20 bg-violet-400/[0.08] px-3 py-1 text-xs font-semibold text-violet-200">{project.label}</span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-violet-100/50">{project.type}</span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-violet-100/50">{project.industry}</span>
            </div>
            <h1 className="page-title mt-6">{project.name}</h1>
            <p className="page-lead">{project.summary}</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="shell">
          <Reveal>
            <ProjectVisual project={project} priority />
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-white/[0.018]">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">The business problem</p>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">What the work needed to address.</h2>
            <p className="mt-6 text-base leading-8 text-violet-100/62">{project.challenge}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow">The response</p>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">A solution bounded by the evidence.</h2>
            <p className="mt-6 text-base leading-8 text-violet-100/62">{project.solution}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal>
            <p className="eyebrow">Features & scope</p>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">What is documented.</h2>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {project.features.map((feature, featureIndex) => (
              <Reveal key={feature} delay={featureIndex * 0.04} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-violet-400/10 text-violet-300"><Check className="size-3.5" aria-hidden="true" /></span>
                <p className="text-sm leading-6 text-violet-100/65">{feature}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-[#17131f]/45">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Development process</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">How the project is framed from evidence to delivery.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {project.process.map((stage, stageIndex) => (
              <Reveal key={stage.title} delay={stageIndex * 0.05} className="rounded-[1.5rem] border border-white/10 bg-[#100e16]/70 p-6 sm:p-7">
                <span className="text-xs font-semibold text-violet-400">0{stageIndex + 1}</span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">{stage.title}</h3>
                <p className="mt-3 text-sm leading-7 text-violet-100/55">{stage.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-violet-300"><Monitor aria-hidden="true" /><p className="text-xs font-semibold tracking-[0.18em] uppercase">Technology</p></div>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white">{project.technologyStatus}</h2>
            {project.technologies.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="rounded-full border border-violet-300/15 bg-violet-400/[0.07] px-3 py-1.5 text-xs font-medium text-violet-100/70">{technology}</span>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-sm leading-7 text-violet-100/58">No implementation stack is specified in the available project evidence.</p>
            )}
          </Reveal>
          <Reveal delay={0.07} className="rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-violet-300"><ShieldCheck aria-hidden="true" /><p className="text-xs font-semibold tracking-[0.18em] uppercase">Intended benefits</p></div>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white">Aims, not fabricated outcomes.</h2>
            <ul className="mt-6 space-y-3">
              {project.intendedBenefits.map((benefit) => (
                <li key={benefit} className="flex gap-3 text-sm leading-6 text-violet-100/62"><Check className="mt-1 size-4 shrink-0 text-violet-300" aria-hidden="true" />{benefit}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="shell grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-violet-300"><Info aria-hidden="true" /><p className="text-xs font-semibold tracking-[0.18em] uppercase">Demonstration access</p></div>
            <p className="mt-5 text-base leading-8 text-violet-100/65">{project.demoNote}</p>
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-violet-500 px-5 text-sm font-semibold text-white">
                Open demonstration
              </a>
            )}
          </Reveal>
          <Reveal delay={0.07} className="rounded-[1.75rem] border border-violet-300/15 bg-violet-400/[0.05] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase">Evidence note</p>
            <p className="mt-5 text-sm leading-7 text-violet-100/60">{project.evidenceNote}</p>
          </Reveal>
        </div>
      </section>

      <nav className="border-t border-white/10 py-12" aria-label="Case study navigation">
        <div className="shell grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          {previous && (
            <Link href={`/portfolio/${previous.slug}`} className="rounded-2xl border border-white/10 p-4 transition hover:border-violet-300/35">
              <span className="text-xs font-semibold text-violet-100/40">Previous project</span>
              <span className="mt-1 block font-display text-lg font-semibold text-white">{previous.name}</span>
            </Link>
          )}
          <ButtonLink href="/portfolio" variant="secondary">All Projects</ButtonLink>
          {next && (
            <Link href={`/portfolio/${next.slug}`} className="rounded-2xl border border-white/10 p-4 text-left transition hover:border-violet-300/35 sm:text-right">
              <span className="text-xs font-semibold text-violet-100/40">Next project</span>
              <span className="mt-1 block font-display text-lg font-semibold text-white">{next.name}</span>
            </Link>
          )}
        </div>
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </main>
  );
}
