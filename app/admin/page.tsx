import Link from "next/link";
import { redirect } from "next/navigation";
import { StatusBadge } from "@/components/admin/status-badge";
import { getAdminContext } from "@/lib/auth";
import type { EnquiryRow } from "@/lib/database.types";
import { enquiryLabels } from "@/lib/enquiry-labels";
import { formatDate } from "@/lib/utils";
import { enquiryStatuses } from "@/lib/validation/enquiry";

export const dynamic = "force-dynamic";

type AdminPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const context = await getAdminContext();
  if (!context) redirect("/admin/login");
  const { q = "" } = await searchParams;
  const { data, error } = await context.supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(250);
  if (error) throw new Error("Enquiries could not be loaded");

  const enquiries = (data ?? []) as EnquiryRow[];
  const search = q.trim().toLocaleLowerCase("en-GB");
  const filtered = search
    ? enquiries.filter((enquiry) =>
        [enquiry.name, enquiry.company, enquiry.email, enquiry.project_type]
          .join(" ")
          .toLocaleLowerCase("en-GB")
          .includes(search),
      )
    : enquiries;

  return (
    <main id="main-content" className="pt-44 pb-24">
      <div className="shell">
        <p className="eyebrow">Private dashboard</p>
        <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div><h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">Enquiry overview</h1><p className="mt-3 text-violet-100/55">Up to 250 recent records, visible only to authorised administrators.</p></div>
          <form className="flex w-full max-w-md gap-2" role="search">
            <label className="sr-only" htmlFor="enquiry-search">Search enquiries</label>
            <input className="form-field" id="enquiry-search" name="q" defaultValue={q} placeholder="Name, company, email or type" />
            <button className="rounded-full bg-violet-500 px-5 text-sm font-semibold text-white" type="submit">Search</button>
          </form>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5"><p className="text-sm text-violet-100/50">Total loaded</p><p className="mt-2 font-display text-3xl font-semibold text-white">{enquiries.length}</p></div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5"><p className="text-sm text-violet-100/50">New</p><p className="mt-2 font-display text-3xl font-semibold text-white">{enquiries.filter((item) => item.status === "New").length}</p></div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5"><p className="text-sm text-violet-100/50">Active</p><p className="mt-2 font-display text-3xl font-semibold text-white">{enquiries.filter((item) => ["Reviewing", "Contacted", "Quoted", "In Progress"].includes(item.status)).length}</p></div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5"><p className="text-sm text-violet-100/50">Won</p><p className="mt-2 font-display text-3xl font-semibold text-white">{enquiries.filter((item) => item.status === "Won").length}</p></div>
        </div>

        <section className="mt-14" aria-labelledby="pipeline-title">
          <h2 className="font-display text-2xl font-semibold text-white" id="pipeline-title">Kanban pipeline</h2>
          <div className="mt-5 grid snap-x grid-flow-col auto-cols-[min(19rem,85vw)] gap-4 overflow-x-auto pb-5">
            {enquiryStatuses.map((status) => {
              const column = enquiries.filter((enquiry) => enquiry.status === status);
              return (
                <div key={status} className="snap-start rounded-3xl border border-white/10 bg-white/[0.025] p-4">
                  <div className="flex items-center justify-between"><StatusBadge status={status} /><span className="text-xs text-violet-100/40">{column.length}</span></div>
                  <div className="mt-4 space-y-3">
                    {column.length ? column.map((enquiry) => (
                      <Link key={enquiry.id} href={`/admin/enquiries/${enquiry.id}`} className="block rounded-2xl border border-white/[0.08] bg-[#17131f] p-4 transition hover:border-violet-300/35">
                        <p className="font-semibold text-white">{enquiry.name}</p><p className="mt-1 truncate text-xs text-violet-100/45">{enquiry.company || enquiry.email}</p><p className="mt-4 text-xs text-violet-300">{enquiryLabels.projectType(enquiry.project_type)}</p>
                      </Link>
                    )) : <p className="py-8 text-center text-sm text-violet-100/35">No enquiries</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-14" aria-labelledby="table-title">
          <div className="flex items-end justify-between gap-4"><h2 className="font-display text-2xl font-semibold text-white" id="table-title">Searchable enquiry table</h2><p className="text-sm text-violet-100/45">{filtered.length} result{filtered.length === 1 ? "" : "s"}</p></div>
          <div className="mt-5 overflow-x-auto rounded-3xl border border-white/10">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead className="bg-white/[0.04] text-xs tracking-wider text-violet-200 uppercase"><tr><th className="px-5 py-4">Enquiry</th><th className="px-5 py-4">Project</th><th className="px-5 py-4">Budget</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Received</th></tr></thead>
              <tbody className="divide-y divide-white/[0.07]">
                {filtered.map((enquiry) => (
                  <tr key={enquiry.id} className="bg-[#17131f]/55 hover:bg-white/[0.035]"><td className="px-5 py-4"><Link className="font-semibold text-white hover:text-violet-300" href={`/admin/enquiries/${enquiry.id}`}>{enquiry.name}</Link><span className="mt-1 block text-xs text-violet-100/40">{enquiry.company || enquiry.email}</span></td><td className="px-5 py-4 text-violet-100/65">{enquiryLabels.projectType(enquiry.project_type)}</td><td className="px-5 py-4 text-violet-100/65">{enquiryLabels.budget(enquiry.budget)}</td><td className="px-5 py-4"><StatusBadge status={enquiry.status} /></td><td className="px-5 py-4 whitespace-nowrap text-violet-100/50">{formatDate(enquiry.created_at)}</td></tr>
                ))}
                {!filtered.length && <tr><td className="px-5 py-10 text-center text-violet-100/45" colSpan={5}>No enquiries match this search.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
