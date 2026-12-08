import type { Metadata } from "next";
import { Braces, Database, Globe2, Workflow } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Website, Software, CRM & Automation Services",
  description:
    "Explore Cognify Digital's website development, bespoke software, CRM systems, API integration and automation services for UK businesses.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Website, Software, CRM & Automation Services",
    description:
      "Digital products and connected systems built around the way your business works.",
    url: "/services",
  },
};

const serviceIcons = [Globe2, Braces, Database, Workflow] as const;

export default function ServicesPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="grid-surface pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="shell relative">
          <p className="eyebrow">Services</p>
          <h1 className="page-title">
            Technology built around <span className="text-gradient">the real work.</span>
          </h1>
          <p className="page-lead">
            From a sharper customer experience to a purpose-built operational
            system, every engagement starts with the problem and the people—not
            a preselected answer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Get a Quote</ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary">
              View the portfolio
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-white/[0.07] bg-[#17131f]/45">
        <div className="shell">
          <SectionHeading
            eyebrow="What we build"
            title={
              <>
                Four capabilities. <span className="text-gradient">One joined-up approach.</span>
              </>
            }
            intro="Choose a focused service or combine disciplines around a wider business outcome. Scope stays explicit, evidence-led and maintainable."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Globe2;
              return (
                <Reveal key={service.slug} delay={index * 0.05}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="card-hover group flex min-h-full flex-col rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 sm:p-8"
                  >
                    <div className="grid size-12 place-items-center rounded-2xl border border-violet-300/25 bg-violet-400/10 text-violet-200">
                      <Icon aria-hidden="true" />
                    </div>
                    <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase">
                      {service.eyebrow}
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 flex-1 text-sm leading-7 text-violet-100/60 sm:text-base">
                      {service.summary}
                    </p>
                    <span className="mt-7 text-sm font-semibold text-violet-200 transition group-hover:text-white">
                      Explore this service
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="How we think"
            title={
              <>
                The solution should earn <span className="text-gradient">its complexity.</span>
              </>
            }
            intro="A build is only useful when the team can understand it, operate it and continue improving it. That principle shapes scope, architecture and handover."
          />
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ["Start with evidence", "Map the users, workflow and constraints before committing to features."],
              ["Design for ownership", "Keep responsibilities, data and operational controls clear from the outset."],
              ["Deliver in working slices", "Validate real behaviour early and keep the product deployable as it grows."],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.025] p-6">
                <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-violet-100/60">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-white/10">
        <div className="shell rounded-[2rem] border border-violet-300/20 bg-[radial-gradient(circle_at_80%_20%,rgba(113,56,232,.3),transparent_35%),rgba(255,255,255,.035)] p-7 sm:p-11 lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="eyebrow">Start with the challenge</p>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Not sure which service fits?
            </h2>
            <p className="mt-5 text-base leading-8 text-violet-100/65">
              Tell us what is slowing the business down or what you want to make possible. Discovery can define the right route.
            </p>
          </div>
          <ButtonLink className="mt-7 shrink-0 lg:mt-0" href="/contact">
            Discuss your project
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
