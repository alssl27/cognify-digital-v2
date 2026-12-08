import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Cognify Digital handles personal information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="shell relative">
          <p className="eyebrow">Privacy</p>
          <h1 className="page-title">Privacy notice</h1>
          <p className="page-lead">How personal information is used when you browse this website, submit an enquiry or access the private administration area.</p>
          <p className="mt-6 text-sm text-violet-100/60">Last updated: 7 December 2026</p>
        </div>
      </section>
      <section className="pb-24 sm:pb-32">
        <div className="shell prose-cognify max-w-4xl">
          <h2>Who is responsible for your information</h2>
          <p>{siteConfig.legalName}, based in {siteConfig.location}, is responsible for the personal information described in this notice. Questions and privacy requests can be sent to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>

          <h2>Information we collect</h2>
          <p>When you submit a project enquiry, we collect the details you choose to provide, including your name, email address, optional phone and company details, project goals, requested features, budget range and timescale. The service may also process limited technical information needed for security, error handling and short-lived rate limiting.</p>
          <p>Private administrators authenticate through Supabase. Authentication records and session cookies are used to protect access to enquiry information.</p>

          <h2>Why we use it</h2>
          <ul>
            <li>To review and respond to an enquiry and take steps towards a potential contract.</li>
            <li>To operate, secure and troubleshoot the website and private dashboard.</li>
            <li>To keep proportionate business records and establish or defend legal claims where necessary.</li>
            <li>To measure aggregate website use through Google Analytics 4 only when analytics consent has been given.</li>
          </ul>
          <p>The intended lawful bases are steps at your request before entering a contract, performance of a contract where one follows, legitimate interests in operating and securing the service, legal obligations where applicable, and consent for non-essential analytics. The applicable basis depends on the purpose and context.</p>

          <h2>Who processes information</h2>
          <p>Depending on the production configuration, service providers may include Vercel for application hosting, Supabase for database and authentication, Resend for transactional email, and Google Analytics for consented analytics. Each provider should be configured under an appropriate data-processing arrangement before launch. Information is not sold.</p>

          <h2>International processing</h2>
          <p>Some service providers may process information outside the UK. Where that applies, the relevant provider and transfer safeguard should be recorded and reviewed as part of production setup.</p>

          <h2>How long information is kept</h2>
          <p>Enquiry information is retained only while it is needed to respond, manage a potential or active project, meet proportionate record-keeping obligations or resolve a dispute. Records should be reviewed periodically and securely deleted or anonymised when no longer needed. Short-lived rate-limit entries expire automatically and do not store a raw IP address.</p>

          <h2>Your rights</h2>
          <p>Depending on the circumstances, UK data-protection law may give you rights to access, correct, erase or restrict the use of your information, object to some processing, receive portable information and withdraw consent. Contact {siteConfig.email} to make a request. You may also complain to the <a href="https://ico.org.uk/make-a-complaint/" rel="noreferrer">Information Commissioner’s Office</a>.</p>

          <h2>Cookies and analytics</h2>
          <p>Non-essential analytics is disabled until you make an affirmative choice. You can change that choice at any time through “Manage cookies” in the footer. See the <Link href="/cookies">cookie notice</Link> for details.</p>

          <h2>Production review</h2>
          <p>This notice must be checked against the final hosting region, supplier contracts, retention practice and business details before the production enquiry service is activated.</p>
        </div>
      </section>
    </main>
  );
}
