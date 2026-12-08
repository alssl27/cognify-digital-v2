import type { Metadata } from "next";
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button";

export const metadata: Metadata = {
  title: "Cookie Notice",
  description: "The necessary and optional cookies used by the Cognify Digital website.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="shell relative">
          <p className="eyebrow">Cookies</p>
          <h1 className="page-title">Cookie notice</h1>
          <p className="page-lead">A clear record of what is stored on your device and how to change your choice.</p>
          <p className="mt-6 text-sm text-violet-100/60">Last updated: 7 December 2026</p>
        </div>
      </section>
      <section className="pb-24 sm:pb-32">
        <div className="shell prose-cognify max-w-4xl">
          <h2>Our approach</h2>
          <p>Necessary storage supports security, authentication and remembering your cookie choice. Google Analytics 4 is optional and its script is not requested until you accept analytics.</p>

          <h2>Storage used by this site</h2>
          <div className="my-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
              <thead className="bg-violet-400/10 text-white"><tr><th className="p-4">Name</th><th className="p-4">Purpose</th><th className="p-4">Category</th><th className="p-4">Duration</th></tr></thead>
              <tbody className="divide-y divide-white/10 text-violet-100/65">
                <tr><td className="p-4 font-mono text-violet-200">cognify_consent</td><td className="p-4">Remembers whether analytics was accepted or rejected.</td><td className="p-4">Necessary</td><td className="p-4">Six months</td></tr>
                <tr><td className="p-4 font-mono text-violet-200">sb-…-auth-token</td><td className="p-4">Maintains a secure Supabase session for authorised dashboard users.</td><td className="p-4">Necessary, admin only</td><td className="p-4">Session-dependent</td></tr>
                <tr><td className="p-4 font-mono text-violet-200">_ga, _ga_…</td><td className="p-4">Distinguishes visits and supports aggregate Google Analytics reporting after consent.</td><td className="p-4">Analytics</td><td className="p-4">Controlled by the configured Google Analytics property; commonly up to two years</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Accepting, rejecting and withdrawing</h2>
          <p>Analytics is off by default. Accept and reject are both available from the first notice. Withdrawing consent prevents new analytics loading on later page views; you may also clear existing cookies through your browser settings.</p>
          <div className="not-prose mt-6 inline-flex min-h-12 items-center rounded-full border border-violet-300/30 bg-violet-400/10 px-5 font-semibold text-violet-100">
            <CookieSettingsButton />
          </div>

          <h2>More information</h2>
          <p>The Information Commissioner’s Office explains the UK rules for <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/" rel="noreferrer">storage and access technologies</a>. This notice should be rechecked whenever analytics, authentication or embedded third-party services change.</p>
        </div>
      </section>
    </main>
  );
}
