import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import { PageHero, Closing, Reveal, Fade, kit } from "@/components/kit";
import ServiceFlow from "@/components/services/ServiceFlow";
import LeadForm from "@/components/lead/LeadForm";
import { getServicePage, serviceSlugs, adjacent } from "@/lib/content/servicePages";
import l from "@/components/lead/lead.module.css";
import JsonLd from "@/components/seo/JsonLd";
import { serviceSchema } from "@/lib/schema";
import { trail } from "@/lib/seo/breadcrumbs";
import s from "./servicePage.module.css";

export function generateStaticParams() {
  return serviceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getServicePage(slug);
  if (!data) return {};
  return {
    title: `${data.pillar.title} | Artors`,
    description: data.pillar.blurb,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getServicePage(slug);
  if (!data) notFound();
  const { pillar, page } = data;
  const { prev, next } = adjacent(slug);

  return (
    <main id="main">
      <JsonLd
        schema={[
          serviceSchema({
            name: pillar.title,
            description: pillar.blurb,
            path: `/services/${slug}`,
          }),
          trail(
            { name: "Services", path: "/services" },
            { name: pillar.title, path: `/services/${slug}` },
          ),
        ]}
      />

      {/* ---- hero ---- */}
      <PageHero title={pillar.title} sub={pillar.blurb}>
        <Button href="/contact" label="Book a free strategy call" arrow />
      </PageHero>

      {/* ---- result statement ---- */}
      <section className={s.resultSec}>
        <div className={kit.wrap}>
          <Fade duration={0.9} delay={0.2}>
            <p className={s.resultText}>
              <span className={s.resultAccent}>{pillar.result}</span>.
            </p>
          </Fade>
          <Fade duration={0.9} delay={0.35}>
            <div className={s.delivers}>
              {pillar.items.map((item) => (
                <span key={item} className={s.chip}>{item}</span>
              ))}
            </div>
          </Fade>
        </div>
      </section>

      {/* ---- what is included ---- */}
      <section className={s.includesSec}>
        <div className={kit.wrap}>
          <Reveal className={s.cards} stagger={0.12} distance={36} duration={0.9}>
            {page.benefits.map((b, i) => (
              <div key={b.title} className={s.card}>
                <span className={s.cardNum}>0{i + 1}</span>
                <h3 className={s.cardTitle}>{b.title}</h3>
                <p className={s.cardText}>{b.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- workflow diagram ---- */}
      <section className={s.flowSec}>
        <div className={kit.wrap}>
          <Fade duration={0.9}>
            <ServiceFlow
              steps={page.flow}
              title={page.flowTitle}
              ariaLabel={`${pillar.title}: ${page.flow.map((f) => f.label).join(", ")}.`}
            />
          </Fade>
        </div>
      </section>

      {/* ---- lead form ---- */}
      <section className={l.embed} aria-labelledby="lead-heading">
        <div className={`shell ${l.embedGrid}`}>
          <div>
            <h2 id="lead-heading" className={l.embedTitle}>
              Scope this for your business.
            </h2>
            <p className={l.embedText}>
              Tell us what you need. We reply within a day.
            </p>
          </div>
          <div>
            <LeadForm presetService={pillar.title} />
          </div>
        </div>
      </section>

      {/* ---- neighbouring services ---- */}
      <nav className={s.pager} aria-label="More services">
        <div className={kit.wrap}>
          <Reveal className={s.pagerRow} stagger={0.1} distance={28} duration={0.8}>
            <Link href={prev.href} className={s.pagerCard}>
              <span className={s.pagerDir}>Previous</span>
              <span className={s.pagerTitle}>{prev.title}</span>
            </Link>
            <Link href={next.href} className={`${s.pagerCard} ${s.pagerRight}`}>
              <span className={s.pagerDir}>Next</span>
              <span className={s.pagerTitle}>{next.title}</span>
            </Link>
          </Reveal>
        </div>
      </nav>

      <Closing />
    </main>
  );
}
