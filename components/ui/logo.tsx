import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-sm"
    >
      <span
        className="grid size-9 place-items-center rounded-xl border border-violet-300/30 bg-violet-400/10 font-display text-sm font-bold text-violet-200 shadow-[0_0_30px_rgba(113,56,232,0.35)] transition-transform duration-300 group-hover:-rotate-6"
        aria-hidden="true"
      >
        C
      </span>
      {!compact && (
        <span className="font-display text-[0.83rem] font-semibold tracking-[0.2em] text-white uppercase">
          Cognify <span className="text-violet-300">Digital</span>
        </span>
      )}
    </Link>
  );
}
