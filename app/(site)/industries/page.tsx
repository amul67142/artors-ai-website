import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Closing, Reveal, kit } from "@/components/kit";
import { industries } from "@/lib/content/industries";
import lib from "@/components/library/library.module.css";
import IndustryIcon from "@/components/library/IndustryIcon";

export const metadata: Metadata = {
  alternates: { canonical: "/industries" },
  title: "Industries | Artors",
  description:
    "What AI systems look like in real estate, healthcare, retail, education, hospitality and professional services. Illustrations of the work, not restrictions on it.",
};

export default function IndustriesIndex() {
  return (
    <main id="main">
      <PageHero
        title="Built for any business"
        tone="with work that shouldn't need a human."
        sub="The systems are industry-agnostic. What changes is the workflow, the vocabulary and the regulations."
      />

      <section className={kit.sec}>
        <div className={kit.wrap}>
          <Reveal className={lib.grid3} stagger={0.1} distance={36} duration={0.9}>
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className={lib.card}
              >
                <IndustryIcon slug={ind.slug} />
                <h3 className={lib.cardTitle}>{ind.name}</h3>
                <p className={lib.cardText}>{ind.rows[0].title}</p>
              </Link>
            ))}
          </Reveal>

          <p className={lib.note}>
            Don&apos;t see your industry? We start every engagement by mapping your
            actual workflow, not by reaching for a template.
          </p>
        </div>
      </section>

      <Closing
        headline="Let's map it to your business."
        sub="One call. We show you exactly what the systems do in your sector."
        cta={{ label: "Book a Strategy Call", href: "/contact" }}
      />
    </main>
  );
}
