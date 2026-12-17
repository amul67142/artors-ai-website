import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { PageHero, Head, FaqList, Closing, Reveal, Fade, kit } from "@/components/kit";
import { pricing } from "@/lib/content/pricing";
import { engagements, faq } from "@/lib/content/sections";
import { pillars } from "@/lib/content/services";
import p from "./pricing.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/pricing" },
  title: "Pricing | Artors",
  description:
    "Pilot first: one system, one outcome, a fixed price, a clean exit if it isn't paying. Scope and an itemised number come out of a thirty-minute consultation call.",
};

/** Short principle cards — the middle card's detail lives in the FAQ. */
const PRINCIPLES = [
  {
    title: pricing.principles[0].title,
    text: pricing.principles[0].text,
  },
  {
    title: pricing.principles[1].title,
    text: "One-off builds are priced differently from always-on agents that run after launch.",
  },
  {
    title: pricing.principles[2].title,
    text: pricing.principles[2].text,
  },
];

/** Global FAQ with the pricing-specific question added at position 1. */
const PRICING_FAQ: { q: string; a: string }[] = [
  faq.items[0],                                               // How fast can we go live?
  {
    q: "Why does an always-on agent cost more than a one-off automation?",
    a: pricing.principles[1].text,
  },
  ...faq.items.slice(1),                                      // rest of the global set
];

export default function PricingPage() {
  return (
    <main id="main">
      <PageHero
        title={pricing.statement}
        sub="Every engagement starts with a scoped pilot: one system, one outcome, a fixed price."
      />

      {/* Principles */}
      <section className={kit.sec} style={{ paddingTop: 0 }}>
        <div className={kit.wrap}>
          <Head a="How we price" />
          <Reveal className={p.principles} stagger={0.1} distance={36} duration={0.9}>
            {PRINCIPLES.map((pr, i) => (
              <div key={pr.title} className={p.principle}>
                <span className={p.principleNo}>0{i + 1}</span>
                <h3 className={p.principleTitle}>{pr.title}</h3>
                <p className={p.principleText}>{pr.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Practices */}
      <section className={kit.sec} style={{ paddingTop: 0 }}>
        <div className={kit.wrap}>
          <Head a={pricing.practicesLabel} />
          <Reveal className={p.practices} stagger={0.06} distance={24} duration={0.7}>
            {pricing.practices.map((practice) => {
              const pillar = pillars.find((pl) => pl.href.endsWith(`/${practice.slug}`));
              if (!pillar) return null;
              return (
                <Link key={practice.slug} href={pillar.href} className={p.practice}>
                  <span className={p.practiceTitle}>{pillar.title}</span>
                  <span className={p.practiceNote}>{practice.note}</span>
                </Link>
              );
            })}
          </Reveal>
          <Fade duration={0.9} delay={0.2}>
            <div className={p.practicesCentre}>
              <p className={p.practicesNote}>{pricing.practicesNote}</p>
              <div style={{ marginTop: 28 }}>
                <Button href={pricing.cta.href} label={pricing.cta.label} arrow />
              </div>
            </div>
          </Fade>
        </div>
      </section>

      {/* Engagements */}
      <section className={kit.sec} style={{ paddingTop: 0 }}>
        <div className={kit.wrap}>
          <Head a="How to engage" b="with us." />
          <Reveal className={p.engagements} stagger={0.12} distance={36} duration={0.9}>
            {engagements.options.map((opt, i) => (
              <div key={opt.title} className={p.engagement}>
                <span className={p.engTag}>{opt.tag}</span>
                <h3 className={p.engTitle}>{opt.title}</h3>
                <ul className={p.engPoints}>
                  {opt.points.map((pt) => (
                    <li key={pt} className={p.engPoint}>{pt}</li>
                  ))}
                </ul>
                <div className={p.engCta}>
                  <Button href={opt.cta.href} label={opt.cta.label} variant={i === 0 ? "primary" : "ghost"} arrow={i === 0} />
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <FaqList a="Questions about pricing," b="answered." items={PRICING_FAQ} />

      <Closing />
    </main>
  );
}
