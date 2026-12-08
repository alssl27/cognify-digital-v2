import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { getAdminContext } from "@/lib/auth";
import { getSupabasePublicConfig } from "@/lib/env";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await getAdminContext()) redirect("/admin");
  const configured = Boolean(getSupabasePublicConfig());

  return (
    <main id="main-content" className="min-h-[75dvh] pt-36 pb-24">
      <div className="shell">
        <div className="glass-panel mx-auto max-w-md rounded-[2rem] p-7 sm:p-10">
          <p className="eyebrow">Private administration</p>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white">Enquiry dashboard</h1>
          <p className="mt-4 text-sm leading-7 text-violet-100/60">Access is restricted to Supabase users whose trusted app metadata contains the administrator role.</p>
          {configured ? (
            <LoginForm />
          ) : (
            <p className="mt-7 rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4 text-sm leading-6 text-amber-50" role="status">
              Supabase is not configured in this environment. Add the documented environment variables before using the private dashboard.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
