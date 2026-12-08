import type { Metadata } from "next";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Project Enquiry",
  description: "Tell Cognify Digital about your website, bespoke software, CRM or automation project through a focused six-stage enquiry.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Start a project with Cognify Digital",
    description: "Share your goals, possible features, budget and timescale through a focused project enquiry.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <section className="page-hero pb-10 sm:pb-14">
        <div className="shell relative">
          <p className="eyebrow">Get a quote</p>
          <h1 className="page-title max-w-5xl">Start with what your business needs to change.</h1>
          <p className="page-lead">You do not need a finished specification. Share the outcome, context and constraints, and Cognify Digital can help shape the right next conversation.</p>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="shell grid gap-8 lg:grid-cols-[0.68fr_1.32fr] lg:items-start">
          <aside className="space-y-5 lg:sticky lg:top-28" aria-label="Contact information">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-6 sm:p-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase">Before you begin</p>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white">Six focused steps</h2>
              <p className="mt-4 text-sm leading-7 text-violet-100/58">The questionnaire covers project type, goals, features, budget, timescale and reply details. Your answers can be revised with the Back button before submission.</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-6 sm:p-7">
              <ul className="space-y-5 text-sm text-violet-100/65">
                <li className="flex gap-3"><Mail className="mt-0.5 size-5 shrink-0 text-violet-300" aria-hidden="true" /><span><span className="block font-semibold text-white">Prefer email?</span><a className="mt-1 block hover:text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></span></li>
                <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-violet-300" aria-hidden="true" /><span><span className="block font-semibold text-white">Based in</span><span className="mt-1 block">{siteConfig.location}, working across the UK</span></span></li>
                <li className="flex gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-violet-300" aria-hidden="true" /><span><span className="block font-semibold text-white">Private by design</span><span className="mt-1 block">Only information needed to understand and respond to the enquiry is requested.</span></span></li>
              </ul>
            </div>
          </aside>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
