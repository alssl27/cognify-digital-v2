import type { Metadata } from "next";
import { PortfolioGallery } from "@/components/portfolio/portfolio-gallery";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore Cognify Digital product work, personal concepts and planned builds, each shown with transparent project status and evidence.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Portfolio & Case Studies | Cognify Digital",
    description:
      "Product work, personal concepts and planned builds presented with honest context.",
    url: "/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="grid-surface pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <p className="eyebrow">Portfolio</p>
            <h1 className="page-title">Work shown with <span className="text-gradient">honest context.</span></h1>
            <p className="page-lead">
              Explore product builds, personal concepts and planned work. Project status, evidence boundaries and unavailable demonstrations are stated directly.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Explore the work"
              title={<>Filter by project type and <span className="text-violet-300">industry together.</span></>}
              intro="Technology labels distinguish verified implementation from a proposed stack or information that has not yet been supplied."
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <PortfolioGallery />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
