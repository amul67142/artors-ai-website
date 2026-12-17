"use client";

import { useState, type FormEvent, type ReactNode } from "react";

import SplitText from "@/components/bits/SplitText";
import GradientText from "@/components/bits/GradientText";
import TextType from "@/components/bits/TextType";
import LogoLoop, { type LogoItem } from "@/components/bits/LogoLoop";
import SpotlightCard from "@/components/bits/SpotlightCard";
import AnimatedContent from "@/components/bits/AnimatedContent";
import FadeContent from "@/components/bits/FadeContent";
import AnimatedList from "@/components/bits/AnimatedList";
import CountUp from "@/components/bits/CountUp";
import ScrollReveal from "@/components/bits/ScrollReveal";
import FlowingMenu from "@/components/bits/FlowingMenu";
import GlareHover from "@/components/bits/GlareHover";

import Button from "@/components/ui/Button";
import { hero, ledger } from "@/lib/content/hero";
import { pillars } from "@/lib/content/services";
import { process, faq, ctaBand, industries as industryNotes } from "@/lib/content/sections";
import { industries as industryList } from "@/lib/content/industries";
import IndustryIcon from "@/components/library/IndustryIcon";
import {
  CallVisual,
  ChatVisual,
  TowerVisual,
  GuardVisual,
  useSeen,
} from "./Visuals";
import FilmCollage, { XrVisual } from "./FilmCollage";
import ClientLogo from "./ClientLogo";
import { logoForClient } from "@/lib/content/clientLogo";
import s from "./home2.module.css";

export type Mark = { id: string; name: string; logoUrl: string | null };

const ACCENT = "#2b5cff";
const INK = "#0a0a0a";

/** Hands a question to the chat agent (components/chat/Jessica.tsx listens). */
function askAgent(question: string) {
  window.dispatchEvent(new CustomEvent("artors:ask", { detail: question }));
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

/** Two-line section heading: the first line in full tone, the second quieter. */
export function Head({
  a,
  b,
  sub,
  align = "center",
}: {
  a: string;
  b?: string;
  sub?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={s.head} data-align={align}>
      <h2 className={s.h2}>
        <span className={s.h2Line}>
          <SplitText
            tag="span"
            text={a}
            splitType="words"
            effect="rise"
            delay={60}
            duration={0.9}
            textAlign={align}
          />
        </span>
        {b && (
          <span className={`${s.h2Line} ${s.h2Tone}`}>
            <SplitText
              tag="span"
              text={b}
              splitType="words"
              effect="rise"
              delay={60}
              duration={0.9}
              textAlign={align}
            />
          </span>
        )}
      </h2>
      {sub && (
        <FadeContent duration={0.9} delay={0.25} className={s.headSub}>
          <p>{sub}</p>
        </FadeContent>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

const QUESTIONS = [
  "Can an agent call my new leads within a minute?",
  "What results have your agents delivered?",
  "How fast can we go live?",
];

const TOPICS = [
  {
    label: "Sales",
    ask: "How do your AI agents help a sales team?",
    icon: <path d="M3 12.500V7M8 12.500v-9M13 12.500V9" />,
  },
  {
    label: "Support",
    ask: "How do your AI agents handle customer support?",
    icon: (
      <path d="M2.500 4.500a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H7l-3 2.500v-2.500a2 2 0 01-1.500-2z" />
    ),
  },
  {
    label: "Operations",
    ask: "What operations work can your AI agents automate?",
    icon: (
      <>
        <circle cx="8" cy="8" r="2.2" />
        <path d="M8 1.800v2M8 12.200v2M1.800 8h2M12.200 8h2M3.600 3.600l1.400 1.400M11 11l1.400 1.400M12.400 3.600L11 5M5 11l-1.400 1.400" />
      </>
    ),
  },
];

function AskBox() {
  const [draft, setDraft] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const question = draft.trim();
    if (!question) return;
    askAgent(question);
    setDraft("");
  };

  return (
    <form className={s.ask} onSubmit={submit}>
      <label className={s.askLine}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask our agent anything…"
          aria-label="Ask our agent a question"
          autoComplete="off"
        />
        {!draft && (
          <span className={s.askGhost} aria-hidden="true">
            <TextType
              as="span"
              text={QUESTIONS}
              typingSpeed={42}
              deletingSpeed={18}
              pauseDuration={2200}
              initialDelay={1400}
              cursorStyle="bar"
              cursorColor={ACCENT}
              startOnVisible
              loop
            />
          </span>
        )}
      </label>
      <div className={s.askRow}>
        {TOPICS.map((t) => (
          <button
            key={t.label}
            type="button"
            className={s.chip}
            onClick={() => askAgent(t.ask)}
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {t.icon}
            </svg>
            {t.label}
          </button>
        ))}
        <span className={s.askBy}>Answered live by an Artors agent</span>
        <button
          type="submit"
          className={s.send}
          aria-label="Send question"
          data-ready={draft.trim() ? "" : undefined}
        >
          <svg viewBox="0 0 16 16" fill="#fff" aria-hidden="true">
            <path d="M14.600 1.400L1.500 6.600c-.5.2-.5.9 0 1.100l4.700 1.700 1.700 4.700c.2.500.9.500 1.100 0z" />
          </svg>
        </button>
      </div>
    </form>
  );
}

function Hero({ marks }: { marks: Mark[] }) {
  const logos: LogoItem[] = marks.map((m) =>
    m.logoUrl
      ? { node: <ClientLogo src={m.logoUrl} name={m.name} />, title: m.name }
      : { node: <span className={s.wordmark}>{m.name}</span>, title: m.name },
  );

  return (
    <section className={s.hero}>
      <div className={s.center}>
        {/* One headline, one size: the setup line in ink, the payoff in the
            moving ink-to-blue gradient. Sentence case on both. */}
        <h1 className={s.h1}>
          <span className={s.h1Line}>
            <SplitText
              tag="span"
              text={hero.headlineSetup}
              splitType="chars"
              effect="rise"
              trigger="load"
              delay={20}
              duration={0.8}
              textAlign="center"
            />
          </span>
          <span className={`${s.h1Line} ${s.h1Payoff}`}>
            <GradientText
              colors={[INK, ACCENT, INK, ACCENT, INK]}
              animationSpeed={9}
              variant="linear"
            >
              {hero.headlinePayoff}
            </GradientText>
          </span>
        </h1>

        <FadeContent trigger="mount" duration={0.9} delay={0.7}>
          <p className={s.sub}>
            Teams of AI agents that run your sales, support and operations end
            to end, so revenue goes up and your team gets its hours back.
          </p>
        </FadeContent>

        <FadeContent
          trigger="mount"
          duration={0.9}
          delay={0.9}
          className={s.cta}
        >
          <Button
            href={hero.primaryCta.href}
            label={hero.primaryCta.label}
            arrow
            className={s.blueBtn}
          />
          <Button
            href="/products"
            label={hero.secondaryCta.label}
            variant="ghost"
            className={s.lineBtn}
          />
        </FadeContent>

        <AnimatedContent
          trigger="mount"
          distance={40}
          duration={1}
          delay={1.05}
          className={s.askWrap}
        >
          <AskBox />
        </AnimatedContent>

        {logos.length > 0 && (
          <FadeContent
            trigger="mount"
            duration={1}
            delay={1.3}
            className={s.clients}
          >
            <p>Trusted by</p>
            <LogoLoop
              logos={logos}
              speed={38}
              logoHeight={36}
              gap={36}
              pauseOnHover
              fadeOut
              fadeOutColor="#ffffff"
              muted={1}
              ariaLabel="Clients"
            />
          </FadeContent>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Agents (black band)                                                 */
/* ------------------------------------------------------------------ */

function Card({
  big,
  title,
  text,
  children,
}: {
  big?: boolean;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <SpotlightCard
      className={`${s.card}${big ? ` ${s.cardBig}` : ""}`}
      theme="dark"
      spotlightColor={ACCENT}
      intensity={0.28}
      borderGlow={0}
      flare={false}
    >
      <div className={s.art}>{children}</div>
      <div className={s.txt}>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </SpotlightCard>
  );
}

function Agents() {
  return (
    <section id="products" className={`${s.band} ${s.agents}`}>
      <div className={s.wrap}>
        <Head
          a="Agents that do the work,"
          b="not just the talking."
          sub="Each one handles a job from the first hello to the finished task, and reports back to your team."
        />
        <AnimatedContent
          className={s.bento}
          stagger={0.1}
          distance={48}
          duration={0.9}
          threshold={0.12}
        >
          <Card
            big
            title="AI calling agent"
            text="Calls new leads in their own language, qualifies them and books the next step on the same call."
          >
            <CallVisual />
          </Card>
          <Card
            big
            title="WhatsApp agent"
            text="Answers questions, shares prices and takes bookings day and night, then hands the serious enquiries to your team."
          >
            <ChatVisual />
          </Card>
          <Card
            title="3D Booking"
            text="Our product for property developers: buyers pick a flat on a 3D tower and see live availability."
          >
            <TowerVisual />
          </Card>
          <Card
            title="AR and VR solutions"
            text="Virtual tours, product try-outs and training, on a headset or a phone."
          >
            <XrVisual />
          </Card>
          <Card
            title="Guardrails built in"
            text="Agents follow your rules, stay on script and pass the call to a person when unsure."
          >
            <GuardVisual />
          </Card>
        </AnimatedContent>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */

function Industries() {
  return (
    <section className={s.sec}>
      <div className={s.wrap}>
        <Head a="Built around your workflow," b="whatever the industry." sub={industryNotes.intro} />
        <AnimatedContent className={s.inds} stagger={0.08} distance={36} duration={0.8}>
          {industryList.map((ind, i) => (
            <a key={ind.slug} href={`/industries/${ind.slug}`} className={s.ind}>
              <IndustryIcon slug={ind.slug} />
              <h3>{ind.name}</h3>
              <p>{industryNotes.items[i]?.note ?? ind.blurb}</p>
            </a>
          ))}
        </AnimatedContent>
        <FadeContent duration={0.8}>
          <p className={s.indsNote}>{industryNotes.closing}</p>
        </FadeContent>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* AI content                                                          */
/* ------------------------------------------------------------------ */

function AiContent() {
  return (
    <section id="ai-content" className={s.band}>
      <div className={s.wrap}>
        <Head
          a="Films, reels and ads,"
          b="generated with AI."
          sub="Cinematic video, product films and social clips, from script to final cut."
        />
        <FilmCollage />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sample run                                                          */
/* ------------------------------------------------------------------ */

function SampleRun() {
  const highlight = ledger.rows.findIndex(
    (r) => "highlight" in r && r.highlight,
  );
  const stats = [
    { to: 5, label: "steps" },
    { to: 85, label: "seconds" },
    { to: 0, label: "human minutes" },
  ];

  return (
    <section className={s.sec}>
      <div className={`${s.wrap} ${s.run}`}>
        <div>
          <Head
            a="One call. Five steps."
            b="Zero human minutes."
            align="left"
          />
          <FadeContent duration={0.9} delay={0.2}>
            <p className={s.runNote}>
              {ledger.note} {ledger.label.toLowerCase()}:{" "}
              {ledger.subject.toLowerCase()}. Four systems hand the work to each
              other while nobody on your team touches it.
            </p>
          </FadeContent>
          <AnimatedContent
            className={s.stats}
            stagger={0.12}
            distance={24}
            duration={0.8}
          >
            {stats.map((st) => (
              <div key={st.label} className={s.stat}>
                <CountUp to={st.to} duration={1.6} className={s.statNum} />
                <span>{st.label}</span>
              </div>
            ))}
          </AnimatedContent>
        </div>
        <AnimatedContent distance={40} duration={0.9} className={s.runList}>
          <AnimatedList
            items={ledger.rows.map((r) => ({
              id: r.time,
              title: r.event,
              description: r.detail,
              meta: `${r.time} · ${r.channel}`,
            }))}
            theme="light"
            accentColor={ACCENT}
            animation="slide"
            stagger={0.12}
            animateOnce
            initialSelectedIndex={highlight}
            enableArrowNavigation={false}
            showGradients={false}
            displayScrollbar={false}
            width="100%"
            maxHeight={640}
          />
        </AnimatedContent>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Results                                                             */
/* ------------------------------------------------------------------ */

export type Result = {
  /** Client or project the numbers belong to. */
  who: string;
  /** What ran, e.g. "AI calling + WhatsApp". */
  tag: string;
  num: number;
  what: string;
  base: { label: string; width: number };
  hit: { label: string; width: number };
  /** Optional link to the full case study. */
  href?: string;
};

const RESULTS: Result[] = [
  {
    who: "Eldeco Skywalk",
    tag: "AI calling + WhatsApp",
    num: 3,
    what: "site visits booked in a single day",
    base: { label: "83 cold leads", width: 78 },
    hit: { label: "3 site visits booked", width: 9 },
    href: "/work/eldeco-skywalk-ai-calling-cold-leads",
  },
  {
    who: "Advitya Techno Park",
    tag: "AI calling + WhatsApp",
    num: 4,
    what: "price requests from a cold WhatsApp list",
    base: { label: "78 cold leads", width: 74 },
    hit: { label: "4 price requests, 1 hot callback", width: 11 },
    href: "/work/narendra-technopark-ai-calling-whatsapp",
  },
];

/**
 * One result: whose it is (their logo when we hold one), the number, and the
 * funnel it came out of. `logoUrl` comes from logoForClient().
 */
export function ResultCard({
  r,
  logoUrl,
}: {
  r: Result;
  logoUrl?: string | null;
}) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const body = (
    <div ref={ref} className={s.result} data-seen={seen || undefined}>
      <div className={s.resultWho}>
        <span className={s.resultClient}>
          {logoUrl && <ClientLogo src={logoUrl} name={r.who} align="left" />}
          <strong>{r.who}</strong>
        </span>
        <span>{r.tag}</span>
      </div>
      <CountUp to={r.num} duration={1.4} className={s.resultNum} />
      <p className={s.resultWhat}>{r.what}</p>
      <div className={s.flow}>
        <div>
          <i style={{ width: `${r.base.width}%` }} />
          {r.base.label}
        </div>
        <div className={s.flowHit}>
          <i style={{ width: `${r.hit.width}%` }} />
          {r.hit.label}
        </div>
      </div>
    </div>
  );
  return (
    <GlareHover
      width="100%"
      height="100%"
      background="#f4f6fb"
      borderRadius="26px"
      borderColor="rgba(10,10,10,.07)"
      glareColor={ACCENT}
      glareOpacity={0.16}
      className={s.resultCard}
    >
      {r.href ? (
        <a
          href={r.href}
          className={s.resultLink}
          aria-label={`${r.who}: read the case study`}
        >
          {body}
        </a>
      ) : (
        body
      )}
    </GlareHover>
  );
}

function Results({ marks }: { marks: Mark[] }) {
  return (
    <section className={s.sec}>
      <div className={s.wrap}>
        <Head
          a="Real campaigns."
          b="Real numbers."
          sub="Two cold lead lists, worked by AI calling and WhatsApp agents. The same agents run in any business that lives on enquiries."
        />
        <AnimatedContent
          className={s.results}
          stagger={0.14}
          distance={44}
          duration={0.9}
        >
          {RESULTS.map((r) => (
            <ResultCard
              key={r.who}
              r={r}
              logoUrl={logoForClient(marks, r.who)}
            />
          ))}
        </AnimatedContent>
        <FadeContent duration={0.8} className={s.more}>
          <Button href="/work" label="See the work" variant="ghost" arrow />
        </FadeContent>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Statement                                                           */
/* ------------------------------------------------------------------ */

function Statement() {
  return (
    <section className={`${s.sec} ${s.statementSec}`}>
      <div className={s.wrap}>
        <ScrollReveal
          baseOpacity={0.14}
          enableBlur={false}
          baseRotation={0}
          containerClassName={s.statement}
          textClassName={s.statementText}
          wordAnimationEnd="center center"
        >
          A senior team in Gurugram. The people who scope your system design it,
          build it, and stay on it. No handoffs, no account managers.
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services (black band)                                               */
/* ------------------------------------------------------------------ */

function Services() {
  return (
    <section className={`${s.band} ${s.servicesBand}`}>
      <div className={s.wrap}>
        <Head a="Seven practices." b="One team that builds them." />
      </div>
      <div className={s.services}>
        <FlowingMenu
          items={pillars.map((p) => ({
            text: p.title,
            link: p.href,
            marquee: p.items.join("  ·  "),
            meta: p.result,
          }))}
          align="left"
          showIndex
          showArrow
          dividers
          dimInactive
          textColor="#ffffff"
          bgColor="transparent"
          marqueeBgColor={ACCENT}
          marqueeTextColor="#ffffff"
          borderColor="rgba(255,255,255,.14)"
          ariaLabel="Services"
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

function Process() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section className={s.sec}>
      <div className={s.wrap}>
        <Head
          a="From one call"
          b="to a system that runs itself."
          sub={process.metaRight.v + "."}
        />
        <div ref={ref} data-seen={seen || undefined}>
          <AnimatedContent
            className={s.steps}
            stagger={0.12}
            distance={36}
            duration={0.9}
          >
            {process.steps.map((st, i) => (
              <div key={st.title} className={s.step}>
                <span className={s.stepNo}>0{i + 1}</span>
                <div className={s.stepBar}>
                  <i
                    style={{
                      width: `${st.pct}%`,
                      transitionDelay: `${0.25 + i * 0.18}s`,
                    }}
                  />
                </div>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function FaqList({
  items = faq.items,
  a = "Questions,",
  b = "answered.",
}: {
  items?: readonly { q: string; a: string }[];
  a?: string;
  b?: string;
}) {
  const [open, setOpen] = useState(0);
  return (
    <section className={s.sec}>
      <div className={`${s.wrap} ${s.faq}`}>
        <Head a={a} b={b} align="left" />
        <AnimatedContent
          className={s.qas}
          stagger={0.06}
          distance={24}
          duration={0.7}
        >
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={s.qa}
                data-open={isOpen || undefined}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`h2-faq-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{item.q}</span>
                  <i aria-hidden="true" />
                </button>
                <div id={`h2-faq-${i}`} className={s.ans} role="region">
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </AnimatedContent>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing band                                                        */
/* ------------------------------------------------------------------ */

export function Closing({
  headline = ctaBand.headline,
  sub = ctaBand.sub,
  cta = ctaBand.cta,
}: {
  headline?: string;
  sub?: string;
  cta?: { label: string; href: string };
}) {
  return (
    <section className={`${s.band} ${s.closing}`}>
      <div className={s.wrap}>
        <SplitText
          tag="h2"
          text={headline}
          splitType="words"
          effect="rise"
          delay={50}
          duration={0.9}
          textAlign="center"
          className={s.closingH}
        />
        <FadeContent duration={0.9} delay={0.3}>
          <p className={s.closingSub}>{sub}</p>
        </FadeContent>
        <FadeContent duration={0.9} delay={0.45} className={s.closingCta}>
          <Button href={cta.href} label={cta.label} variant="invert" arrow />
        </FadeContent>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default function Home2({ marks }: { marks: Mark[] }) {
  return (
    <>
      <main id="main" className={s.page}>
        <Hero marks={marks} />
        <Agents />
        <Industries />
        <AiContent />
        <SampleRun />
        <Results marks={marks} />
        <Statement />
        <Services />
        <Process />
        <FaqList />
        <Closing />
      </main>
    </>
  );
}
