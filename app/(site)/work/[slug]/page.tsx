import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero, Closing, Reveal, Fade, CountUp, ClientLogo } from "@/components/kit";
import { kit } from "@/components/kit";
import { getCaseStudies, getCaseStudy, getClientMarks } from "@/lib/content/db";
import { logoForClient, clientLabel } from "@/lib/content/clientLogo";
import c from "@/components/sections/caseStudy.module.css";

/**
 * A single case study — Admin -> Case studies.
 *
 * Prerendered for whatever is published at build time; anything published
 * afterwards renders on first request and is then cached, so adding a study in
 * the admin never needs a redeploy. With an empty table this generates no
 * paths at all and the route simply 404s, which is correct.
 */

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return { title: "Not found | Artors" };

  return {
    title: `${study.title} | Artors`,
    description: study.summary ?? undefined,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const [study, marks] = await Promise.all([getCaseStudy(slug), getClientMarks()]);
  if (!study) notFound();

  const clientName = clientLabel(study.clientName);
  const logoUrl = logoForClient(marks, clientName);

  const sections = [
    { heading: "The challenge", body: study.challenge },
    { heading: "What we built", body: study.solution },
    { heading: "The outcome", body: study.outcome },
  ].filter((section) => section.body);

  /**
   * Split metrics into numeric (shown big with CountUp) and text ones.
   * Plain numbers get the big treatment; everything else stays compact.
   */
  const numericMetrics = (study.metrics ?? []).filter((m) => /^\d+$/.test(m.value.trim()));
  const textMetrics = (study.metrics ?? []).filter((m) => !/^\d+$/.test(m.value.trim()));

  return (
    <main id="main">
      <PageHero
        title={study.title}
        sub={study.summary ?? undefined}
      >
        {logoUrl && clientName && (
          <span className={c.heroLogo}>
            <ClientLogo src={logoUrl} name={clientName} align="left" />
            <strong className={c.heroClient}>{clientName}</strong>
          </span>
        )}
        {!logoUrl && clientName && (
          <span className={c.heroLogo}>
            <strong className={c.heroClient}>{clientName}</strong>
          </span>
        )}
      </PageHero>

      {/* Metrics row: big numbers */}
      {Array.isArray(study.metrics) && study.metrics.length > 0 && (
        <section className={c.metricsSection}>
          <div className={kit.wrap}>
            <Reveal stagger={0.1} distance={28} duration={0.8}>
              <dl className={c.metrics}>
                {numericMetrics.map((metric) => (
                  <div key={metric.label} className={c.metric}>
                    <dt className={c.metricLabel}>{metric.label}</dt>
                    <dd className={c.metricValue}>
                      <CountUp
                        to={parseInt(metric.value, 10)}
                        duration={1.4}
                        className={c.metricNum}
                      />
                    </dd>
                  </div>
                ))}
                {textMetrics.map((metric) => (
                  <div key={metric.label} className={c.metric}>
                    <dt className={c.metricLabel}>{metric.label}</dt>
                    <dd className={c.metricValue}>
                      <span className={c.metricNum}>{metric.value}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>
      )}

      {/* Cover image */}
      {study.coverUrl && (
        <section className={c.coverSection}>
          <div className={kit.wrap}>
            <Fade duration={0.9}>
              <div className={c.cover}>
                <Image
                  src={study.coverUrl}
                  alt=""
                  fill
                  sizes="(min-width: 1200px) 1100px, 100vw"
                  className={c.coverImg}
                  priority
                  unoptimized
                />
              </div>
            </Fade>
          </div>
        </section>
      )}

      {/* Prose body sections */}
      {sections.length > 0 && (
        <section className={kit.sec} style={{ paddingTop: 0 }}>
          <div className={kit.wrap}>
            {sections.map((section) => (
              <Fade key={section.heading} duration={0.9}>
                <div className={c.block}>
                  <h2 className={c.blockHeading}>{section.heading}</h2>
                  <div className={c.blockBody}>
                    {section.body!.split(/\n{2,}/).map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              </Fade>
            ))}
          </div>
        </section>
      )}

      <Closing
        headline="Want the same result measured on your numbers?"
        sub="We scope it on one call."
        cta={{ label: "Book a free strategy call", href: "/contact" }}
      />
    </main>
  );
}
