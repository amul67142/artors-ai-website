import type { ReactNode } from "react";
import SplitText from "@/components/bits/SplitText";
import GradientText from "@/components/bits/GradientText";
import FadeContent from "@/components/bits/FadeContent";
import s from "@/components/home2/home2.module.css";

/**
 * THE PAGE KIT — the homepage's look, as parts every other page is built from.
 *
 *   PageHero      white hero with the soft blue/teal wash: one headline
 *                 (optional second line in the moving gradient), one short
 *                 line of text, optional buttons as children.
 *   Head          two-line section heading; second line is the quieter tone.
 *   ResultCard    a client result: logo, big number, the funnel bars.
 *   FaqList       accordion.
 *   Closing       the black call-to-action band that ends a page.
 *   ClientLogo    a client logo drawn at the same visual size as the others.
 *   Reveal / RevealGroup   scroll entrances (React Bits AnimatedContent).
 *
 * Layout classes live in components/home2/home2.module.css and are meant to
 * be reused: `wrap` (page width), `sec` (white section), `band` (black
 * rounded section), `steps` + `step` (tinted cards, 4-up), `results`
 * (2-up), `stats` + `stat` + `statNum` (big numbers).
 *
 * This file is deliberately NOT a client module. Server pages read class
 * names from `kit` (a CSS module object); behind a "use client" boundary that
 * object arrives as an empty reference and every `kit.wrap` becomes
 * undefined, which silently removes the page margins.
 *
 * House rules: three text sizes plus headings (15 / 16 / 18, card titles 22),
 * sentence case everywhere, no badge above a headline, and a picture or a
 * number before a paragraph.
 */

export { Head, ResultCard, FaqList, Closing } from "@/components/home2/Home2";
export type { Result } from "@/components/home2/Home2";
export { default as ClientLogo } from "@/components/home2/ClientLogo";
export { default as Reveal } from "@/components/bits/AnimatedContent";
export { default as Fade } from "@/components/bits/FadeContent";
export { default as CountUp } from "@/components/bits/CountUp";
export { default as SpotlightCard } from "@/components/bits/SpotlightCard";
export { useLive, useSeen } from "@/components/home2/Visuals";
export { s as kit };

export function PageHero({
  title,
  tone,
  sub,
  children,
}: {
  /** First line of the headline, in ink. */
  title: string;
  /** Optional second line, in the moving ink-to-blue gradient. */
  tone?: string;
  /** One or two short sentences under the headline. */
  sub?: string;
  /** Buttons. */
  children?: ReactNode;
}) {
  return (
    <section className={s.pageHero}>
      <div className={s.center}>
        <h1 className={`${s.h1} ${s.h1Page}`}>
          <span className={s.h1Line}>
            <SplitText tag="span" text={title} splitType="words" effect="rise" trigger="load" delay={45} duration={0.85} textAlign="center" />
          </span>
          {tone && (
            <span className={`${s.h1Line} ${s.h1Payoff}`}>
              <GradientText colors={["#0a0a0a", "#2b5cff", "#0a0a0a", "#2b5cff", "#0a0a0a"]} animationSpeed={9} variant="linear">
                {tone}
              </GradientText>
            </span>
          )}
        </h1>
        {sub && (
          <FadeContent trigger="mount" duration={0.9} delay={0.55}>
            <p className={s.sub}>{sub}</p>
          </FadeContent>
        )}
        {children && (
          <FadeContent trigger="mount" duration={0.9} delay={0.75} className={s.cta}>
            {children}
          </FadeContent>
        )}
      </div>
    </section>
  );
}
