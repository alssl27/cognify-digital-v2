import { Plus } from "lucide-react";

export function FaqList({ items }: { items: Array<{ question: string; answer: string }> }) {
  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex min-h-16 list-none items-center justify-between gap-5 py-4 font-display text-lg font-medium text-white marker:content-none">
            {item.question}
            <Plus className="size-5 shrink-0 text-violet-300 transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="max-w-3xl pb-6 pr-9 text-sm leading-7 text-violet-100/60 sm:text-base">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
