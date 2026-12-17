import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Head, Closing, Reveal, Fade, kit } from "@/components/kit";
import ServiceFlow from "@/components/services/ServiceFlow";
import { industries, getIndustry, adjacentIndustry } from "@/lib/content/industries";
import { pillars } from "@/lib/content/services";
import JsonLd from "@/components/seo/JsonLd";
import { trail } from "@/lib/seo/breadcrumbs";
import lib from "@/components/library/library.module.css";

/** Keyword-matched icon for each row card — same tinted-square style as the
 *  industry index cards, with a small line drawing chosen by the card subject. */
function RowIcon({ title }: { title: string }) {
  const t = title.toLowerCase();
  let icon: React.ReactNode;

  if (t.includes("visit") || t.includes("booking") || t.includes("booked") || t.includes("appointment") || t.includes("demo")) {
    // calendar
    icon = (
      <>
        <rect x="4" y="6" width="16" height="14" rx="2" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <line x1="8" y1="3" x2="8" y2="7" />
        <line x1="16" y1="3" x2="16" y2="7" />
        <rect x="8" y="13" width="3" height="2" rx="0.5" />
      </>
    );
  } else if (t.includes("follow") || t.includes("reminder") || t.includes("re-engage") || t.includes("lapsed")) {
    // bell / notification
    icon = (
      <>
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </>
    );
  } else if (t.includes("channel") || t.includes("partner") || t.includes("intake")) {
    // people / network
    icon = (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        <circle cx="18" cy="9" r="2" />
        <path d="M22 21v-1.5a3 3 0 0 0-2.5-2.96" />
      </>
    );
  } else if (t.includes("cod") || t.includes("confirm") || t.includes("no-show")) {
    // checkmark / verify
    icon = (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12l3 3 5-5" />
      </>
    );
  } else if (t.includes("return") || t.includes("queue")) {
    // return arrow
    icon = (
      <>
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
      </>
    );
  } else if (t.includes("catalogue") || t.includes("content") || t.includes("report")) {
    // document / grid
    icon = (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <line x1="8" y1="8" x2="16" y2="8" />
        <line x1="8" y1="12" x2="16" y2="12" />
        <line x1="8" y1="16" x2="13" y2="16" />
      </>
    );
  } else if (t.includes("quer") || t.includes("question") || t.includes("answer")) {
    // chat bubble
    icon = (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </>
    );
  } else if (t.includes("document") || t.includes("handled")) {
    // folder / file
    icon = (
      <>
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
      </>
    );
  } else {
    // generic bolt / automation
    icon = <polygon points="13 2 3 14 12 14 11 22 21 10 12 10" />;
  }

  return (
    <div className={lib.icon}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {icon}
      </svg>
    </div>
  );
}

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return {
    title: `AI Systems for ${ind.name} | Artors`,
    description: ind.blurb,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const { prev, next } = adjacentIndustry(slug);
  const linked = pillars.filter((p) => ind.pillars.some((ps) => p.href.endsWith(`/${ps}`)));

  return (
    <main id="main">
      <JsonLd
        schema={trail(
          { name: "Industries", path: "/industries" },
          { name: ind.name, path: `/industries/${slug}` },
        )}
      />

      <PageHero
        title={`AI systems for ${ind.name}.`}
        sub={ind.blurb}
      >
        <a href="/contact" className="btn">
          <span className="btn__mask">
            <span className="btn__track">
              <span className="btn__label">Book a strategy call</span>
              <span className="btn__label btn__label--ghost">Book a strategy call</span>
            </span>
          </span>
        </a>
      </PageHero>

      <section className={kit.sec} aria-label="How it runs" style={{ paddingBottom: 48 }}>
        <div className={kit.wrap}>
          <Fade duration={0.9}>
            <ServiceFlow
              steps={ind.flow}
              title={ind.flowTitle}
              ariaLabel={`${ind.name}: ${ind.flow.map((f) => f.label).join(", ")}.`}
            />
          </Fade>
        </div>
      </section>

      <section className={kit.sec} style={{ paddingTop: 0 }}>
        <div className={kit.wrap}>
          <Head a="What it looks like" b="in your sector." align="left" />
          <Reveal className={lib.grid3} stagger={0.1} distance={36} duration={0.9}>
            {ind.rows.map((row) => (
              <div key={row.title} className={lib.card}>
                <RowIcon title={row.title} />
                <h3 className={lib.cardTitle}>{row.title}</h3>
                <p className={lib.cardText}>{row.text}</p>
              </div>
            ))}
          </Reveal>

          {linked.length > 0 && (
            <Fade duration={0.8} delay={0.2}>
              <div style={{ marginTop: 48 }}>
                <p style={{ margin: "0 0 16px", fontSize: 15, color: "var(--muted)" }}>
                  Practices we usually combine here
                </p>
                <div className={lib.chips}>
                  {linked.map((p) => (
                    <Link key={p.href} href={p.href} className={lib.chip}>
                      {p.title}
                    </Link>
                  ))}
                </div>
              </div>
            </Fade>
          )}
        </div>
      </section>

      <Closing
        headline={`Map this to your ${ind.name.toLowerCase()} business.`}
        sub="Tell us what you run and what you want moved. We reply within a day."
        cta={{ label: "Book a Strategy Call", href: "/contact" }}
      />

      <nav className={lib.pager} aria-label="More industries">
        <div className={`${kit.wrap} ${lib.pagerRow}`}>
          <Link href={`/industries/${prev.slug}`} className={lib.pagerLink}>
            <span className={lib.pagerDir}>&larr; Previous</span>
            <span className={lib.pagerTitle}>{prev.name}</span>
          </Link>
          <Link href={`/industries/${next.slug}`} className={`${lib.pagerLink} ${lib.pagerRight}`}>
            <span className={lib.pagerDir}>Next &rarr;</span>
            <span className={lib.pagerTitle}>{next.name}</span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
