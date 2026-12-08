import { Clock3 } from "lucide-react";
import Link from "next/link";
import type { Article } from "@/lib/content/articles";
import { getArticleReadingTime } from "@/lib/content/articles";
import { formatDate } from "@/lib/utils";

export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className={`card-hover group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] ${featured ? "p-7 sm:p-9" : "p-6"}`}>
      <div className="absolute -top-20 -right-20 size-48 rounded-full bg-violet-600/0 blur-[65px] transition-colors duration-500 group-hover:bg-violet-600/20" aria-hidden="true" />
      <div className="relative flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold tracking-[0.08em] text-violet-300 uppercase">
        <span>{article.category}</span>
        <span className="text-violet-100/35">{formatDate(article.publishedAt)}</span>
      </div>
      <h2 className={`relative mt-5 font-display font-semibold tracking-[-0.035em] text-white ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
        <Link className="after:absolute after:inset-0" href={`/insights/${article.slug}`}>{article.title}</Link>
      </h2>
      <p className="relative mt-4 flex-1 text-sm leading-7 text-violet-100/60 sm:text-base">{article.description}</p>
      <div className="relative mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-sm">
        <span className="inline-flex items-center gap-2 text-violet-100/45"><Clock3 className="size-4" aria-hidden="true" />{getArticleReadingTime(article)} min read</span>
        <span className="font-semibold text-violet-200 transition group-hover:text-white">Read insight</span>
      </div>
    </article>
  );
}
