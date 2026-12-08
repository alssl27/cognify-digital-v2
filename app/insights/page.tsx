import type { Metadata } from "next";
import { ArticleCard } from "@/components/insights/article-card";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { articles, articleCategories } from "@/lib/content/articles";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical guidance from Cognify Digital on websites, bespoke software, CRM systems, API integrations, accessibility and performance.",
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Technology Insights | Cognify Digital",
    description: "Technical tutorials and practical business technology advice, written for useful decisions.",
    url: "/insights",
  },
};

export default function InsightsPage() {
  const featured = articles[0];

  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="shell relative">
          <p className="eyebrow">Insights</p>
          <h1 className="page-title">Practical thinking for better technology decisions.</h1>
          <p className="page-lead">Technical tutorials and grounded business guidance across websites, software, CRM and connected systems.</p>
        </div>
      </section>

      {featured && (
        <section className="pb-16 sm:pb-20" aria-labelledby="featured-insight-heading">
          <div className="shell">
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase" id="featured-insight-heading">Featured insight</p>
            <Reveal><ArticleCard article={featured} featured /></Reveal>
          </div>
        </section>
      )}

      <div className="border-t border-white/[0.07]">
        {articleCategories.map((category) => {
          const categoryArticles = articles.filter((article, index) => article.category === category && index !== 0);
          if (!categoryArticles.length) return null;
          const categoryId = `category-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <section key={category} className="section-pad border-b border-white/[0.07]" aria-labelledby={categoryId}>
              <div className="shell">
                <div className="flex items-end justify-between gap-5">
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl" id={categoryId}>{category}</h2>
                  <span className="text-sm text-violet-100/40">{categoryArticles.length} {categoryArticles.length === 1 ? "article" : "articles"}</span>
                </div>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  {categoryArticles.map((article, index) => (
                    <Reveal key={article.slug} delay={index * 0.05}><ArticleCard article={article} /></Reveal>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="section-pad">
        <div className="shell rounded-[2rem] border border-violet-300/20 bg-violet-400/[0.08] p-7 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="eyebrow">Have a specific challenge?</p>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Turn the reading into a useful next step.</h2>
            <p className="mt-4 text-base leading-7 text-violet-100/60">Tell us where the process, website or system is creating friction.</p>
          </div>
          <ButtonLink href="/contact" className="mt-7 lg:mt-0">Discuss your project</ButtonLink>
        </div>
      </section>
    </main>
  );
}
