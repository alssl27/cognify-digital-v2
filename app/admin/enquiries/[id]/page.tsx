import { notFound, redirect } from "next/navigation";
import { StatusBadge } from "@/components/admin/status-badge";
import { addEnquiryNote, updateEnquiryStatus } from "@/app/admin/actions";
import { getAdminContext } from "@/lib/auth";
import type { EnquiryNoteRow, EnquiryRow, EnquiryStatusHistoryRow } from "@/lib/database.types";
import { enquiryLabels } from "@/lib/enquiry-labels";
import { formatDate } from "@/lib/utils";
import { enquiryStatuses } from "@/lib/validation/enquiry";

export const dynamic = "force-dynamic";

export default async function EnquiryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const context = await getAdminContext();
  if (!context) redirect("/admin/login");
  const { id } = await params;
  const [enquiryResult, notesResult, historyResult] = await Promise.all([
    context.supabase.from("enquiries").select("*").eq("id", id).single(),
    context.supabase.from("enquiry_notes").select("*").eq("enquiry_id", id).order("created_at", { ascending: false }),
    context.supabase.from("enquiry_status_history").select("*").eq("enquiry_id", id).order("created_at", { ascending: false }),
  ]);
  if (enquiryResult.error || !enquiryResult.data) notFound();
  if (notesResult.error || historyResult.error) throw new Error("The complete enquiry record could not be loaded");

  const enquiry = enquiryResult.data as EnquiryRow;
  const notes = (notesResult.data ?? []) as EnquiryNoteRow[];
  const history = (historyResult.data ?? []) as EnquiryStatusHistoryRow[];

  return (
    <main id="main-content" className="pt-44 pb-24">
      <div className="shell">
        <a className="text-sm font-semibold text-violet-300 hover:text-white" href="/admin">Back to enquiries</a>
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div><p className="text-sm text-violet-100/45">Received {formatDate(enquiry.created_at)} · Reference {enquiry.id.slice(0, 8)}</p><h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">{enquiry.name}</h1><p className="mt-3 text-violet-100/60">{enquiry.company || enquiry.email}</p></div>
          <StatusBadge status={enquiry.status} />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-6">
            <section className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8" aria-labelledby="brief-title">
              <h2 className="font-display text-2xl font-semibold text-white" id="brief-title">Project brief</h2>
              <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                <div><dt className="text-xs font-semibold tracking-wider text-violet-300 uppercase">Project type</dt><dd className="mt-2 text-violet-100/70">{enquiryLabels.projectType(enquiry.project_type)}</dd></div>
                <div><dt className="text-xs font-semibold tracking-wider text-violet-300 uppercase">Budget</dt><dd className="mt-2 text-violet-100/70">{enquiryLabels.budget(enquiry.budget)}</dd></div>
                <div><dt className="text-xs font-semibold tracking-wider text-violet-300 uppercase">Timescale</dt><dd className="mt-2 text-violet-100/70">{enquiryLabels.timescale(enquiry.timescale)}</dd></div>
                <div><dt className="text-xs font-semibold tracking-wider text-violet-300 uppercase">Consent</dt><dd className="mt-2 text-violet-100/70">{enquiry.consent ? "Confirmed" : "Not confirmed"}</dd></div>
              </dl>
              <div className="mt-8"><h3 className="font-semibold text-white">Goals</h3><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-violet-100/62">{enquiry.goals}</p></div>
              <div className="mt-8"><h3 className="font-semibold text-white">Requested features</h3><ul className="mt-3 grid gap-2 sm:grid-cols-2">{enquiry.features.map((feature) => <li key={feature} className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-sm text-violet-100/65">{feature}</li>)}</ul>{enquiry.feature_details && <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-violet-100/55">{enquiry.feature_details}</p>}</div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8" aria-labelledby="notes-title">
              <h2 className="font-display text-2xl font-semibold text-white" id="notes-title">Internal notes</h2>
              <form action={addEnquiryNote} className="mt-5"><input type="hidden" name="id" value={enquiry.id} /><label className="sr-only" htmlFor="note-body">New internal note</label><textarea className="form-field min-h-32 resize-y" id="note-body" name="body" maxLength={4000} placeholder="Add context for the team…" required /><button className="mt-3 min-h-11 rounded-full bg-violet-500 px-5 text-sm font-semibold text-white" type="submit">Add note</button></form>
              <div className="mt-7 space-y-3">{notes.map((note) => <article key={note.id} className="rounded-2xl border border-white/[0.08] bg-[#17131f] p-4"><p className="whitespace-pre-wrap text-sm leading-6 text-violet-100/68">{note.body}</p><p className="mt-3 text-xs text-violet-100/35">{formatDate(note.created_at)} · administrator {note.author_id.slice(0, 8)}</p></article>)}{!notes.length && <p className="text-sm text-violet-100/40">No internal notes yet.</p>}</div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-3xl border border-white/10 bg-white/[0.025] p-5" aria-labelledby="status-title">
              <h2 className="font-display text-xl font-semibold text-white" id="status-title">Update status</h2>
              <form action={updateEnquiryStatus} className="mt-4 space-y-3"><input type="hidden" name="id" value={enquiry.id} /><label className="sr-only" htmlFor="enquiry-status">Status</label><select className="form-field" id="enquiry-status" name="status" defaultValue={enquiry.status}>{enquiryStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select><button className="min-h-11 w-full rounded-full bg-violet-500 px-4 text-sm font-semibold text-white" type="submit">Save status</button></form>
            </section>
            <section className="rounded-3xl border border-white/10 bg-white/[0.025] p-5" aria-labelledby="contact-title"><h2 className="font-display text-xl font-semibold text-white" id="contact-title">Contact</h2><dl className="mt-4 space-y-4 text-sm"><div><dt className="text-violet-100/40">Email</dt><dd className="mt-1 break-all"><a className="text-violet-200 hover:text-white" href={`mailto:${enquiry.email}`}>{enquiry.email}</a></dd></div><div><dt className="text-violet-100/40">Phone</dt><dd className="mt-1 text-violet-100/70">{enquiry.phone ? <a className="hover:text-white" href={`tel:${enquiry.phone}`}>{enquiry.phone}</a> : "Not supplied"}</dd></div></dl></section>
            <section className="rounded-3xl border border-white/10 bg-white/[0.025] p-5" aria-labelledby="history-title"><h2 className="font-display text-xl font-semibold text-white" id="history-title">Status history</h2><ol className="mt-4 space-y-4">{history.map((item) => <li key={item.id} className="border-l border-violet-300/25 pl-3 text-sm"><p className="text-violet-100/70">{item.from_status ? `${item.from_status} → ${item.to_status}` : `Created as ${item.to_status}`}</p><p className="mt-1 text-xs text-violet-100/35">{formatDate(item.created_at)}</p></li>)}</ol></section>
          </aside>
        </div>
      </div>
    </main>
  );
}
