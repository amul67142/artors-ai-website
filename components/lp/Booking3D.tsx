"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Head, FaqList, Reveal, Fade } from "@/components/kit";
import SplitText from "@/components/bits/SplitText";
import GradientText from "@/components/bits/GradientText";
import { TowerVisual } from "@/components/home2/Visuals";
import k from "@/components/home2/home2.module.css";
import s from "./lp.module.css";

/**
 * Landing page: 3D booking viewer for property developers (Google Ads).
 *
 * Built phone first, because most ad clicks arrive on a phone: the headline,
 * the button and the video fit the first screens, the form needs four taps,
 * and a "Book a demo" bar stays at the bottom until the form is on screen.
 *
 * Every feature named here is one the demo video shows. Nothing else is
 * claimed.
 */

type Contact = {
  phone: string;
  phoneDisplay: string;
  whatsappUrl: string | null;
  email: string;
  address: string;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;

const SLOTS = ["10 am to 1 pm", "1 pm to 4 pm", "4 pm to 7 pm"];

const FEATURES = [
  {
    title: "See the whole project",
    text: "A 360° orbit around the site, by day or by night.",
    icon: (
      <>
        <ellipse cx="12" cy="12" rx="9" ry="4" />
        <path d="M12 4v16" />
        <circle cx="12" cy="12" r="2.2" />
      </>
    ),
  },
  {
    title: "Live availability",
    text: "Available and sold homes are marked, tower by tower.",
    icon: (
      <>
        <rect x="4" y="5" width="6" height="6" rx="1.5" />
        <rect x="14" y="5" width="6" height="6" rx="1.5" />
        <rect x="4" y="14" width="6" height="6" rx="1.5" />
        <path d="M14.500 17l2 2 3.500-4" />
      </>
    ),
  },
  {
    title: "Walk through the home",
    text: "A 360° walkthrough of the flat, from the inside.",
    icon: (
      <>
        <path d="M4 20V9l8-5 8 5v11" />
        <path d="M10 20v-6h4v6" />
      </>
    ),
  },
];

const STEPS = [
  { title: "You share", text: "Project renders, floor plans and the inventory sheet." },
  { title: "We build", text: "The 3D view of your project, with every flat clickable." },
  { title: "Buyers explore", text: "Your team shares one link. Buyers pick a flat and enquire." },
];

const FAQ = [
  {
    q: "Do buyers need to install an app?",
    a: "No. It opens in the browser on a phone, tablet or laptop, from a link your team shares.",
  },
  {
    q: "What do you need from us?",
    a: "Your project renders or 3D files, floor plans and the inventory sheet. On the demo call we tell you exactly what is needed for your project.",
  },
  {
    q: "Can it show which flats are available?",
    a: "Yes. Each flat is marked available or sold, and buyers can move tower by tower and floor by floor.",
  },
  {
    q: "What does it cost?",
    a: "It depends on the size of the project and the views you want. You get a clear, itemised quote after the demo.",
  },
];

/** Plays the demo video only while it is on screen. */
function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <figure className={s.videoFrame}>
      <video
        ref={ref}
        className={s.video}
        poster="/lp/3d-booking-poster.webp"
        controls
        muted
        loop
        playsInline
        preload="none"
        aria-label="Recorded walkthrough of the 3D booking viewer"
      >
        <source src="/lp/3d-booking-demo.mp4" type="video/mp4" />
      </video>
      <figcaption>A recorded walkthrough of the viewer, 1 min 40 s. Tap the speaker for sound.</figcaption>
    </figure>
  );
}

function BookingForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [today, setToday] = useState("");

  // Set on the client so the server and the browser never disagree on the date.
  useEffect(() => {
    const d = new Date();
    setToday(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const day = text("day");
    const slot = text("slot");

    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: text("name"),
          phone: text("phone"),
          company: text("company"),
          service: "3D Booking demo",
          message: `Demo requested for ${day || "any day"}, ${slot}.`,
          // Keeps the ad click details (gclid, utm) with the lead.
          sourcePath: `${window.location.pathname}${window.location.search}`.slice(0, 200),
          website: text("website"),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
      window.gtag?.("event", "generate_lead", { form: "3d-booking-demo" });
      if (ADS_ID && ADS_LEAD_LABEL) {
        window.gtag?.("event", "conversion", { send_to: `${ADS_ID}/${ADS_LEAD_LABEL}` });
      }
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className={s.formCard} role="status">
        <div className={s.done}>
          <span className={s.doneTick} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12.500l4.500 4.500L19 7.500" />
            </svg>
          </span>
          <h3>Request received.</h3>
          <p>We will confirm your slot on WhatsApp or by phone within one working day.</p>
        </div>
      </div>
    );
  }

  return (
    <form className={s.formCard} onSubmit={submit} noValidate={false}>
      <div className={s.field}>
        <label htmlFor="lp-name">Your name</label>
        <input id="lp-name" name="name" type="text" required minLength={2} maxLength={120} autoComplete="name" />
      </div>
      <div className={s.field}>
        <label htmlFor="lp-phone">Phone or WhatsApp</label>
        <input
          id="lp-phone"
          name="phone"
          type="tel"
          required
          minLength={7}
          maxLength={40}
          inputMode="tel"
          autoComplete="tel"
          pattern="[0-9+()\-\s]{7,}"
        />
      </div>
      <div className={s.field}>
        <label htmlFor="lp-company">Company or project</label>
        <input id="lp-company" name="company" type="text" maxLength={160} autoComplete="organization" />
      </div>
      <div className={s.fieldRow}>
        <div className={s.field}>
          <label htmlFor="lp-day">Preferred day</label>
          <input id="lp-day" name="day" type="date" min={today || undefined} />
        </div>
        <div className={s.field}>
          <label htmlFor="lp-slot">Time</label>
          <select id="lp-slot" name="slot" defaultValue={SLOTS[0]}>
            {SLOTS.map((slot) => (
              <option key={slot}>{slot}</option>
            ))}
          </select>
        </div>
      </div>
      {/* Honeypot: people never see or fill this. */}
      <input className={s.trap} name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <button type="submit" className={s.submit} disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Book my free demo"}
      </button>
      {state === "error" && (
        <p className={s.formError} role="alert">
          That did not go through. Check your name and phone number and try again.
        </p>
      )}
      <p className={s.formNote}>Free, 20 minutes, on a video call. No spam.</p>
    </form>
  );
}

export default function Booking3D({ contact }: { contact: Contact }) {
  const bookRef = useRef<HTMLElement>(null);
  const [formOnScreen, setFormOnScreen] = useState(false);

  // The bottom bar steps aside once the form itself is visible.
  useEffect(() => {
    const el = bookRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setFormOnScreen(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className={s.top}>
        <Link href="/" className={s.brand} aria-label="Artors home">
          <Image src="/artors-wordmark.png" alt="Artors" width={391} height={96} priority />
        </Link>
        <div className={s.topActions}>
          <a href={`tel:${contact.phone}`} className={s.topPhone}>
            {contact.phoneDisplay}
          </a>
          <a href="#book" className={s.topCta}>
            Book a demo
          </a>
        </div>
      </header>

      <main id="main" className={s.page}>
        {/* ---------- hero ---------- */}
        <section className={s.hero}>
          <div className={s.heroInner}>
            <h1 className={s.h1}>
              <span className={s.h1Line}>
                <SplitText
                  tag="span"
                  text="Let buyers pick their flat in 3D."
                  splitType="words"
                  effect="rise"
                  trigger="load"
                  delay={45}
                  duration={0.85}
                  textAlign="center"
                />
              </span>
              <span className={`${s.h1Line} ${s.h1Tone}`}>
                <GradientText colors={["#0a0a0a", "#2b5cff", "#0a0a0a", "#2b5cff", "#0a0a0a"]} animationSpeed={9} variant="linear">
                  Before they visit the site.
                </GradientText>
              </span>
            </h1>
            <Fade trigger="mount" duration={0.9} delay={0.5}>
              <p className={s.sub}>
                An interactive 3D view of your project that opens in any browser. Buyers orbit the site, tap a tower and a
                flat, and see price and availability.
              </p>
            </Fade>
            <Fade trigger="mount" duration={0.9} delay={0.7} className={s.heroCta}>
              <a href="#book" className={s.primary}>
                Book a free demo
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 12L12 4M5.500 4H12v6.500" />
                </svg>
              </a>
              {contact.whatsappUrl && (
                <a href={contact.whatsappUrl} className={s.secondary} target="_blank" rel="noopener noreferrer">
                  WhatsApp us
                </a>
              )}
            </Fade>
            <Fade trigger="mount" duration={0.9} delay={0.85}>
              <ul className={s.chips}>
                <li>Opens in any browser</li>
                <li>No app to install</li>
                <li>Built from your project renders</li>
              </ul>
            </Fade>
          </div>

          <Reveal trigger="mount" distance={40} duration={1} delay={0.9} className={s.videoWrap}>
            <DemoVideo />
          </Reveal>
        </section>

        {/* ---------- what buyers can do ---------- */}
        <section className={s.sec}>
          <div className={k.wrap}>
            <Head a="What your buyers" b="can do with it." />
            <div className={s.features}>
              <Reveal distance={40} duration={0.9} className={s.featureBig}>
                <div className={s.featureArt}>
                  <TowerVisual />
                </div>
                <div className={s.featureTxt}>
                  <h3>Tap a tower, then a flat</h3>
                  <p>Every flat shows its plan, area, price and floor.</p>
                </div>
              </Reveal>
              <Reveal className={s.featureList} stagger={0.1} distance={32} duration={0.8}>
                {FEATURES.map((f) => (
                  <div key={f.title} className={s.feature}>
                    <span className={s.featureIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24">{f.icon}</svg>
                    </span>
                    <div>
                      <h3>{f.title}</h3>
                      <p>{f.text}</p>
                    </div>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- how it works ---------- */}
        <section className={s.sec}>
          <div className={k.wrap}>
            <Head a="Three steps" b="to your own 3D view." />
            <Reveal className={s.steps} stagger={0.12} distance={32} duration={0.8}>
              {STEPS.map((step, i) => (
                <div key={step.title} className={s.step}>
                  <span className={s.stepNo}>0{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ---------- book ---------- */}
        <section id="book" ref={bookRef} className={s.book}>
          <div className={`${k.wrap} ${s.bookGrid}`}>
            <div className={s.bookCopy}>
              <h2>Book a free 20-minute demo.</h2>
              <ul>
                <li>See the viewer running on a full project.</li>
                <li>Tell us about your project and what you want buyers to see.</li>
                <li>Leave with a clear, itemised scope.</li>
              </ul>
              <p className={s.bookAlt}>
                Prefer to talk now? Call <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
                {contact.whatsappUrl && (
                  <>
                    {" "}
                    or{" "}
                    <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">
                      message us on WhatsApp
                    </a>
                  </>
                )}
                .
              </p>
            </div>
            <BookingForm />
          </div>
        </section>

        {/* ---------- questions ---------- */}
        <FaqList items={FAQ} />
      </main>

      <footer className={s.foot}>
        <p>
          © {new Date().getFullYear()} Artors{contact.address ? ` · ${contact.address}` : ""}
        </p>
        <p>
          <Link href="/security">Privacy and data</Link> · <Link href="/">artors.in</Link> ·{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </footer>

      {/* Phone only: one tap to the form, from anywhere on the page. */}
      <div className={s.bar} data-hidden={formOnScreen || undefined}>
        <a href="#book" className={s.barCta}>
          Book a free demo
        </a>
        {contact.whatsappUrl && (
          <a href={contact.whatsappUrl} className={s.barWa} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3a9 9 0 00-7.700 13.600L3 21l4.500-1.200A9 9 0 1012 3z" />
              <path d="M8.800 8.500c.5 2.800 2.200 4.700 5.300 5.800l1.400-1.300 2 1" />
            </svg>
          </a>
        )}
      </div>
    </>
  );
}
