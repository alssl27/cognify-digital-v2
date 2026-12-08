import type { EnquiryStatus } from "@/lib/validation/enquiry";
import { cn } from "@/lib/utils";

const colour: Record<EnquiryStatus, string> = {
  New: "border-violet-300/30 bg-violet-400/10 text-violet-200",
  Reviewing: "border-sky-300/30 bg-sky-400/10 text-sky-100",
  Contacted: "border-cyan-300/30 bg-cyan-400/10 text-cyan-100",
  Quoted: "border-amber-300/30 bg-amber-400/10 text-amber-100",
  "In Progress": "border-fuchsia-300/30 bg-fuchsia-400/10 text-fuchsia-100",
  Won: "border-emerald-300/30 bg-emerald-400/10 text-emerald-100",
  Lost: "border-white/15 bg-white/[0.04] text-violet-100/60",
};

export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return <span className={cn("inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold", colour[status])}>{status}</span>;
}
