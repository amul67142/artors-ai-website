import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Closing, Reveal, kit } from "@/components/kit";
import JsonLd from "@/components/seo/JsonLd";
import { trail } from "@/lib/seo/breadcrumbs";
import { getInsights } from "@/lib/content/db";
import { readingMinutes } from "@/lib/markdown";
import lib from "@/components/library/library.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/insights" },
  title: "Insights | Artors",
  description:
    "Practical writing on AI automation for Indian businesses — what the terms mean, what the systems cost you to run, and how to tell a real use case from a demo.",
};

function formatDate(d: Date | string | null) {
  if (!d) return null;
  return new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function InsightsPage() {
  const posts = await getInsights();

  return (
    <main id="main">
      <JsonLd schema={trail({ name: "Insights", path: "/insights" })} />

      <PageHero
        title="What we have learned building this."
        sub="No trend pieces. What the terms actually mean, what these systems cost to run, and how to tell a real use case from a demo."
      />

      <section className={kit.sec} style={{ paddingTop: 0 }}>
        <div className={kit.wrap}>
          {posts.length === 0 ? (
            <p className={lib.note}>Nothing published yet.</p>
          ) : (
            <Reveal className={lib.grid2} stagger={0.1} distance={36} duration={0.9}>
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/insights/${post.slug}`}
                  className={`${lib.card} ${lib.textCard}`}
                >
                  <p className={lib.cardMeta}>
                    {[formatDate(post.publishedAt), `${readingMinutes(post.body)} min read`]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <h3 className={lib.cardTitle}>{post.title}</h3>
                  {post.excerpt && <p className={lib.cardText}>{post.excerpt}</p>}
                </Link>
              ))}
            </Reveal>
          )}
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
