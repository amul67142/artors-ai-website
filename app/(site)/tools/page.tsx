import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Closing, Reveal, kit } from "@/components/kit";
import JsonLd from "@/components/seo/JsonLd";
import { trail } from "@/lib/seo/breadcrumbs";
import { tools } from "@/lib/content/tools";
import lib from "@/components/library/library.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/tools" },
  title: "Free Calculators | Artors",
  description:
    "Free calculators for Indian businesses: what unanswered calls cost you each month, and what a manual process costs you each year. No sign-up, nothing stored.",
};

/** Simple line icons for each tool type. */
function ToolIcon({ component }: { component: string }) {
  const icons: Record<string, React.ReactNode> = {
    "missed-call": (
      <>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    ),
    "automation-roi": (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <line x1="8" y1="16" x2="8" y2="12" />
        <line x1="12" y1="16" x2="12" y2="8" />
        <line x1="16" y1="16" x2="16" y2="10" />
      </>
    ),
    "website-agent": (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0" />
      </>
    ),
  };

  return (
    <div className={lib.icon}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {icons[component] ?? <circle cx="12" cy="12" r="6" />}
      </svg>
    </div>
  );
}

export default function ToolsPage() {
  return (
    <main id="main">
      <JsonLd schema={trail({ name: "Tools", path: "/tools" })} />

      <PageHero
        title="Put a number on it first."
        sub="Free calculators for the decisions that usually get made on instinct. No sign-up, nothing stored."
      />

      <section className={kit.sec} style={{ paddingTop: 0 }}>
        <div className={kit.wrap}>
          <Reveal className={lib.grid3} stagger={0.1} distance={36} duration={0.9}>
            {tools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className={`${lib.card} ${lib.textCard}`}
              >
                <ToolIcon component={tool.component} />
                <h3 className={lib.cardTitle}>{tool.title}</h3>
                <p className={lib.cardText}>{tool.metaDescription}</p>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <Closing
        headline="Now you have the number."
        sub="The useful question is what to do about it. That is one call."
        cta={{ label: "Book a Consultation Call", href: "/contact" }}
      />
    </main>
  );
}
