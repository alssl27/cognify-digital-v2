import type { Metadata } from "next";
import { Clock3 } from "lucide-react";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/insights/article-card";
import { ButtonLink } from "@/components/ui/button-link";
import {
  articles,
  getArticle,
  getArticleReadingTime,
  getRelatedArticles,
} from "@/lib/content/articles";
import { siteConfig } from "@/lib/site";
import { formatDate } from "@/lib/utils";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      url: `/insights/${article.slug}`,
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      section: article.category,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);
  const articleUrl = `${siteConfig.url}/insights/${article.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    articleSection: article.category,
    mainEntityOfPage: articleUrl,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Insights", item: `${siteConfig.url}/insights` },
      { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
    ],
  };

  return (
    <main id="main-content">
      <article>
        <header className="page-hero pb-14">
          <div className="shell relative max-w-5xl">
            <ButtonLink href="/insights" variant="quiet" className="mb-8 min-h-0 py-0 text-sm">Back to Insights</ButtonLink>
            <p className="eyebrow">{article.category}</p>
            <h1 className="page-title text-[clamp(2.8rem,7vw,5.75rem)]">{article.title}</h1>
            <p className="page-lead">{article.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-violet-100/45">
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              <span className="inline-flex items-center gap-2"><Clock3 className="size-4" aria-hidden="true" />{getArticleReadingTime(article)} min read</span>
            </div>
          </div>
        </header>

        <div className="border-y border-white/[0.07] bg-white/[0.018]">
          <div className="shell grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_15rem] lg:py-20">
            <div className="prose-cognify max-w-3xl">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  )}
                </section>
              ))}
            </div>
            <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Article summary">
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase">In this insight</p>
                <ol className="mt-4 space-y-3 text-sm leading-6 text-violet-100/55">
                  {article.sections.map((section, index) => <li key={section.heading}><span className="mr-2 text-violet-400">{index + 1}.</span>{section.heading}</li>)}
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section-pad" aria-labelledby="related-insights-title">
          <div className="shell">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl" id="related-insights-title">Related insights</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {related.map((item) => <ArticleCard key={item.slug} article={item} />)}
            </div>
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c") }} />
    </main>
  );
}
