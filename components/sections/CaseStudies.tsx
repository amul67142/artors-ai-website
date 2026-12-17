"use client";

import Link from "next/link";
import { ClientLogo, CountUp, Reveal, Fade } from "@/components/kit";
import s from "./caseStudies.module.css";
import { clientLabel } from "@/lib/content/clientLogo";

type Mark = { name: string; logoUrl: string | null };
type Metric = { label: string; value: string };
type Study = {
  id: number;
  slug: string;
  title: string;
  clientName: string | null;
  industry: string | null;
  summary: string | null;
  metrics: Metric[] | null;
};

/**
 * Picks the first metric whose value is a plain number (the "hero" stat
 * shown big with CountUp) and returns the rest as the compact row.
 */
function splitMetrics(metrics: Metric[] | null): {
  hero: { value: number; label: string } | null;
  rest: Metric[];
} {
  if (!metrics || metrics.length === 0) return { hero: null, rest: [] };
  const heroIdx = metrics.findIndex((m) => /^\d+$/.test(m.value.trim()));
  if (heroIdx === -1) return { hero: null, rest: metrics };
  return {
    hero: { value: parseInt(metrics[heroIdx].value, 10), label: metrics[heroIdx].label },
    rest: metrics.filter((_, i) => i !== heroIdx),
  };
}

function Arrow() {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M3 11L11 3M11 3H4M11 3v7" />
    </svg>
  );
}

export default function CaseStudies({
  studies,
  marks,
}: {
  studies: Study[];
  marks: Mark[];
}) {
  if (studies.length === 0) return null;

  const findLogo = (name: string | null) => {
    if (!name) return null;
    const wanted = name.trim().toLowerCase();
    if (!wanted) return null;
    const hit = marks.find((m) => {
      if (!m.logoUrl) return false;
      const have = m.name.trim().toLowerCase();
      return have.length > 2 && (wanted.includes(have) || have.includes(wanted));
    });
    return hit?.logoUrl ?? null;
  };

  return (
    <Reveal stagger={0.12} distance={44} duration={0.9} threshold={0.1}>
      <div className={s.grid}>
        {studies.map((study) => {
          const clientName = clientLabel(study.clientName);
          const logoUrl = findLogo(clientName);
          const { hero, rest } = splitMetrics(study.metrics);

          return (
            <Link
              key={study.id}
              href={`/work/${study.slug}`}
              className={s.card}
              aria-label={`${clientName ?? study.title}: read the case study`}
            >
              <div className={s.cardTop}>
                <span className={s.cardClient}>
                  {logoUrl && <ClientLogo src={logoUrl} name={clientName!} align="left" />}
                  <strong>{clientName ?? "Client"}</strong>
                </span>
                {study.industry && <span className={s.cardIndustry}>{study.industry}</span>}
              </div>

              <h3 className={s.cardTitle}>{study.title}</h3>

              {study.summary && <p className={s.cardSummary}>{study.summary}</p>}

              {hero && (
                <div className={s.cardHero}>
                  <CountUp to={hero.value} duration={1.4} className={s.heroNum} />
                  <span className={s.heroLabel}>{hero.label}</span>
                </div>
              )}

              {rest.length > 0 && (
                <div className={s.cardMetrics}>
                  {rest.map((m) => (
                    <span key={m.label} className={s.cardMetric}>
                      <span className={s.metricVal}>{m.value}</span>
                      <span className={s.metricLbl}>{m.label}</span>
                    </span>
                  ))}
                </div>
              )}

              <span className={s.cardArrow}>
                Read the study <Arrow />
              </span>
            </Link>
          );
        })}
      </div>
    </Reveal>
  );
}
