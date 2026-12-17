import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Closing, kit } from "@/components/kit";
import JsonLd from "@/components/seo/JsonLd";
import ArticleBody from "@/components/content/ArticleBody";
import FaqBlock from "@/components/content/FaqBlock";
import { articleSchema, faqSchema } from "@/lib/schema";
import { trail } from "@/lib/seo/breadcrumbs";
import { getInsight, getInsights, getTeam } from "@/lib/content/db";
import { readingMinutes } from "@/lib/markdown";
import a from "./article.module.css";

/**
 * One insight. Section 3 of the SEO brief, in order: direct answer under the
 * H1, body, FAQ, author and dates, related links, one CTA.
 */

export async function generateStaticParams() {
  return (await getInsights()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) return { title: "Not found | Artors" };

  return {
    title: `${post.title} | Artors`,
    description: post.excerpt ?? post.directAnswer?.slice(0, 155) ?? undefined,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt ?? undefined,
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt?.toISOString(),
    },
  };
}

function formatDate(d: Date | string | null) {
  if (!d) return null;
  return new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) notFound();

  const team = await getTeam();
  const author =
    team.find((p) => p.name === post.authorName) ?? team.find((p) => p.isFounder) ?? null;
  const authorName = post.authorName ?? author?.name ?? null;

  const others = (await getInsights()).filter((p) => p.slug !== slug).slice(0, 3);
  const published = formatDate(post.publishedAt);
  const updated =
    post.updatedAt && post.publishedAt &&
    new Date(post.updatedAt).toDateString() !== new Date(post.publishedAt).toDateString()
      ? formatDate(post.updatedAt)
      : null;

  return (
    <main id="main">
      <JsonLd
        schema={[
          articleSchema({
            headline: post.title,
            description: post.excerpt,
            path: `/insights/${slug}`,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            image: post.coverUrl,
            authors: author ? [author] : [],
          }),
          faqSchema(post.faq ?? []),
          trail(
            { name: "Insights", path: "/insights" },
            { name: post.title, path: `/insights/${slug}` },
          ),
        ]}
      />

      <PageHero
        title={post.title}
        sub={post.directAnswer ?? undefined}
      />

      <section className={kit.sec} style={{ paddingTop: 0 }}>
        <div className={kit.wrap}>
          <p className={a.byline}>
            {[
              authorName && `By ${authorName}`,
              published && `Published ${published}`,
              updated && `Updated ${updated}`,
              `${readingMinutes(post.body)} min read`,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>

          <ArticleBody markdown={post.body} noCounter>
            <FaqBlock items={post.faq} />

            {others.length > 0 && (
              <section className={a.related}>
                <h2 className={a.relatedHeading}>More insights</h2>
                <ul className={a.relatedList}>
                  {others.map((other) => (
                    <li key={other.id}>
                      <Link href={`/insights/${other.slug}`} className={a.relatedLink}>
                        {other.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </ArticleBody>
        </div>
      </section>

      <Closing
        headline="Want this working on your numbers?"
        sub="We scope it on one call."
        cta={{ label: "Book a Consultation Call", href: "/contact" }}
      />
    </main>
  );
}
