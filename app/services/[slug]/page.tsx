import type { Metadata } from "next";
import { Check, Layers3 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { FaqList } from "@/components/ui/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";
import { getService, services } from "@/lib/content/services";
import { siteConfig } from "@/lib/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

const projectNames: Record<string, string> = {
  "cognify-crm": "Cognify CRM",
  "studio-54": "STUDIO 54",
  arco: "ARCO",
  "abs-properties-crm": "ABS Properties CRM",
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const title = service.title;
  return {
    title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${title} | Cognify Digital`,
      description: service.summary,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${siteConfig.url}/services/${service.slug}`,
    areaServed: { "@type": "Country", name: "United Kingdom" },
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="grid-surface pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-violet-100/50">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link className="hover:text-white" href="/">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link className="hover:text-white" href="/services">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-violet-200">{service.shortTitle}</li>
            </ol>
          </nav>
          <p className="eyebrow">{service.eyebrow}</p>
          <h1 className="page-title max-w-5xl">{service.title}</h1>
          <p className="page-lead">{service.summary}</p>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-violet-100/50 sm:text-base">
            {service.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Get a Quote</ButtonLink>
            <ButtonLink href="/services" variant="secondary">All services</ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-[#17131f]/45">
        <div className="shell">
          <SectionHeading
            eyebrow="Why it matters"
            title={<>Designed for <span className="text-gradient">useful outcomes.</span></>}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {service.benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 0.06}>
                <article className="card-hover h-full rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 sm:p-7">
                  <span className="text-xs font-semibold tracking-[0.16em] text-violet-400">0{index + 1}</span>
                  <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight text-white">{benefit.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-violet-100/60">{benefit.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <div className="grid size-12 place-items-center rounded-2xl border border-violet-300/25 bg-violet-400/10 text-violet-200">
              <Layers3 aria-hidden="true" />
            </div>
            <h2 className="mt-7 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">What the engagement can include</h2>
            <p className="mt-5 text-base leading-8 text-violet-100/60">
              The final scope follows discovery. These are the core capabilities available—not a promise that every project needs every item.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-sm leading-6 text-violet-100/75">
                <Check className="mt-0.5 size-4 shrink-0 text-violet-300" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad border-y border-white/10 bg-[#17131f]/35">
        <div className="shell">
          <SectionHeading
            eyebrow="Relevant work"
            title={<>Explore the <span className="text-gradient">project evidence.</span></>}
            intro="Case studies separate verified project facts, personal concepts and intended benefits—without invented results."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {service.projectSlugs.map((projectSlug) => (
              <Link key={projectSlug} href={`/portfolio/${projectSlug}`} className="card-hover rounded-3xl border border-white/10 bg-white/[0.035] p-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase">Case study</p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-white">{projectNames[projectSlug] ?? projectSlug}</h2>
                <p className="mt-4 text-sm font-semibold text-violet-200">View project detail</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
          <SectionHeading eyebrow="Frequently asked" title={<>Questions before <span className="text-gradient">we begin.</span></>} />
          <FaqList items={service.faqs} />
        </div>
      </section>

      <section className="section-pad border-t border-white/10">
        <div className="shell rounded-[2rem] border border-violet-300/20 bg-[radial-gradient(circle_at_80%_20%,rgba(113,56,232,.3),transparent_35%),rgba(255,255,255,.035)] p-7 sm:p-11 lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="eyebrow">A solution shaped around you</p>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">Bring the challenge. We will map the next step.</h2>
            <p className="mt-5 text-base leading-8 text-violet-100/65">The enquiry takes a few minutes and gives us enough context for a useful first conversation.</p>
          </div>
          <ButtonLink className="mt-7 shrink-0 lg:mt-0" href="/contact">Start your enquiry</ButtonLink>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </main>
  );
}
