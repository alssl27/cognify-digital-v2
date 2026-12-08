export default function Loading() {
  return (
    <main id="main-content" className="grid min-h-[70dvh] place-items-center pt-24" aria-live="polite" aria-busy="true">
      <div className="flex items-center gap-3 text-sm font-semibold text-violet-200"><span className="size-3 animate-pulse rounded-full bg-violet-400" aria-hidden="true" />Loading Cognify Digital…</div>
    </main>
  );
}
