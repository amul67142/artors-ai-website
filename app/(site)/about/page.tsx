import type { Metadata } from "next";
import { PageHero, Head, Closing, Reveal, Fade, kit } from "@/components/kit";
import Team from "@/components/sections/Team";
import a from "./about.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About | Artors",
  description:
    "A senior AI agency in Gurugram. The people who scope your system design it, build it, and stay on it. No handoffs, no account managers.",
};

const FACTS = [
  {
    title: "Gurugram, India",
    text: "A senior team working across India. Everything delivered remotely and managed online.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Days, not months",
    text: "Systems live quickly, pilot first, so the result is proven before anything scales.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: "AI agents end to end",
    text: "Voice, chat, automation, marketing and content — one team builds and runs the full system.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
];

const WHY = [
  {
    title: "Outcomes, not tech jargon",
    text: "We measure success in revenue, cost and hours saved — not features shipped.",
  },
  {
    title: "We speak Indian business",
    text: "English, Hindi and Hinglish. Workflows built for how your customers actually talk and decide.",
  },
  {
    title: "Fast to value",
    text: "Pilot first, so the result is proven before anything scales.",
  },
  {
    title: "We stay on the hook",
    text: "Ongoing management and optimisation — not a handoff that gathers dust.",
  },
];

export default async function AboutPage() {
  return (
    <main id="main">
      <PageHero
        title="A senior team in Gurugram"
        tone="that builds and stays on it."
        sub="Artors is a full-service AI agency working with businesses across India. We build the systems that answer, book, follow up, automate and report — so your numbers move."
      />

      <Team />

      <section className={kit.sec}>
        <div className={kit.wrap}>
          <Head a="What we are" b="in three facts." />
          <Reveal className={a.facts} stagger={0.1} distance={36} duration={0.9}>
            {FACTS.map((f) => (
              <div key={f.title} className={a.fact}>
                <div className={a.factIcon}>{f.icon}</div>
                <h3 className={a.factTitle}>{f.title}</h3>
                <p className={a.factText}>{f.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className={kit.sec}>
        <div className={kit.wrap}>
          <Head a="Why businesses" b="choose us." />
          <Reveal className={a.whyGrid} stagger={0.1} distance={36} duration={0.9}>
            {WHY.map((w, i) => (
              <div key={w.title} className={a.whyCard}>
                <span className={a.whyNo}>0{i + 1}</span>
                <h3 className={a.whyTitle}>{w.title}</h3>
                <p className={a.whyText}>{w.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Closing />
    </main>
  );
}
