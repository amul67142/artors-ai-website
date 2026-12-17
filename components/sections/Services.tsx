"use client";

import Link from "next/link";
import { pillars } from "@/lib/content/services";
import { kit, Reveal } from "@/components/kit";
import s from "./services.module.css";

/**
 * Seven practice cards: each has an SVG icon, title, blurb, and
 * three micro-deliverable chips. Used on the /services index page.
 */

const ICONS = [
  /* 01 AI Application Development — brackets with diamond */
  <svg key="01" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <path d="M18 16L6 28l12 12" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M38 16l12 12-12 12" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M28 20l6 8-6 8-6-8z" fill="rgba(43,92,255,0.12)" stroke="var(--accent)" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>,
  /* 02 Business Process Automation — connected flow */
  <svg key="02" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <circle cx="10" cy="28" r="6" stroke="var(--accent)" strokeWidth="2" />
    <circle cx="28" cy="28" r="6" fill="rgba(43,92,255,0.12)" stroke="var(--accent)" strokeWidth="2" />
    <circle cx="46" cy="28" r="6" stroke="var(--accent)" strokeWidth="2" />
    <path d="M16 28h6m6 0h6" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
    <path d="M20 25l3 3-3 3m16-6l3 3-3 3" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  /* 03 Custom AI Agents — hub with satellites */
  <svg key="03" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <circle cx="28" cy="28" r="9" fill="rgba(43,92,255,0.1)" stroke="var(--accent)" strokeWidth="2" />
    <circle cx="28" cy="28" r="3" fill="var(--accent)" />
    <circle cx="28" cy="8" r="4" stroke="var(--accent)" strokeWidth="1.8" />
    <circle cx="11" cy="42" r="4" stroke="var(--accent)" strokeWidth="1.8" />
    <circle cx="45" cy="42" r="4" stroke="var(--accent)" strokeWidth="1.8" />
    <path d="M28 19v-7M20 34l-6 5m16-5l6 5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
  /* 04 Conversational AI — chat bubble */
  <svg key="04" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <path d="M10 12h28a4 4 0 014 4v14a4 4 0 01-4 4H22l-6 6v-6h-6a4 4 0 01-4-4V16a4 4 0 014-4z" fill="rgba(43,92,255,0.08)" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
    <path d="M18 22h12M18 28h6" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
  </svg>,
  /* 05 AI Marketing & Growth — ascending bars */
  <svg key="05" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <rect x="8" y="32" width="10" height="14" rx="3" fill="rgba(43,92,255,0.08)" stroke="var(--accent)" strokeWidth="1.8" />
    <rect x="23" y="22" width="10" height="24" rx="3" fill="rgba(43,92,255,0.12)" stroke="var(--accent)" strokeWidth="1.8" />
    <rect x="38" y="12" width="10" height="34" rx="3" fill="rgba(43,92,255,0.18)" stroke="var(--accent)" strokeWidth="1.8" />
  </svg>,
  /* 06 AI Content & Video — play frame */
  <svg key="06" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <rect x="6" y="12" width="44" height="32" rx="6" fill="rgba(43,92,255,0.06)" stroke="var(--accent)" strokeWidth="2" />
    <path d="M24 22v12l10-6z" fill="var(--accent)" opacity="0.8" />
  </svg>,
  /* 07 AI Consulting — compass */
  <svg key="07" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <circle cx="28" cy="28" r="18" stroke="var(--accent)" strokeWidth="2" />
    <circle cx="28" cy="28" r="2.5" fill="var(--accent)" />
    <path d="M28 10v6m0 24v6M10 28h6m24 0h6" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
    <path d="M28 16l5 12-5 4-5-4z" fill="rgba(43,92,255,0.14)" stroke="var(--accent)" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>,
];

export default function Services() {
  return (
    <section className={s.section}>
      <div className={kit.wrap}>
        <Reveal className={s.grid} stagger={0.08} distance={36} duration={0.9} threshold={0.1}>
          {pillars.map((p, i) => (
            <Link key={p.href} href={p.href} className={s.card}>
              <div className={s.icon}>{ICONS[i]}</div>
              <h2 className={s.title}>{p.title}</h2>
              <p className={s.blurb}>{p.blurb}</p>
              <div className={s.chips}>
                {p.items.map((item) => (
                  <span key={item} className={s.chip}>{item}</span>
                ))}
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
