import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Closing, Reveal, kit } from "@/components/kit";
import JsonLd from "@/components/seo/JsonLd";
import { trail } from "@/lib/seo/breadcrumbs";
import { getGlossary } from "@/lib/content/db";
import lib from "@/components/library/library.module.css";
import g from "./glossary.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/glossary" },
  title: "AI Glossary | Artors",
  description:
    "Plain definitions of the AI automation terms that come up in real projects — agents, RAG, intent recognition, workflow automation — written for business owners, not engineers.",
};

export default async function GlossaryPage() {
  const terms = await getGlossary();

  // Alphabetical groups, so the index scans like a reference rather than a list.
  const groups = new Map<string, typeof terms>();
  for (const term of terms) {
    const letter = term.term[0]?.toUpperCase() ?? "#";
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter)!.push(term);
  }

  return (
    <main id="main">
      <JsonLd schema={trail({ name: "Glossary", path: "/glossary" })} />

      <PageHero
        title="The words, without the sales pitch."
        sub="Every term here comes up in real projects. Definitions are written for the person paying for the system, not the person building it."
      />

      <section className={kit.sec} style={{ paddingTop: 0 }}>
        <div className={kit.wrap}>
          {terms.length === 0 ? (
            <p className={lib.note}>Nothing published yet.</p>
          ) : (
            [...groups.entries()].map(([letter, items]) => (
              <div key={letter} className={g.group}>
                <p className={g.letter} aria-hidden="true">
                  {letter}
                </p>
                <Reveal className={g.list} stagger={0.06} distance={24} duration={0.7}>
                  {items.map((term) => (
                    <Link
                      key={term.id}
                      href={`/glossary/${term.slug}`}
                      className={`${lib.card} ${lib.textCard}`}
                    >
                      <h3 className={lib.cardTitle} style={{ fontSize: 18 }}>{term.term}</h3>
                      <p className={lib.cardText} style={{ fontSize: 15 }}>{term.definition}</p>
                    </Link>
                  ))}
                </Reveal>
              </div>
            ))
          )}
        </div>
      </section>

      <Closing
        headline="Wondering whether this applies to your business?"
        sub="That is a thirty-minute call, not a research project."
        cta={{ label: "Book a Consultation Call", href: "/contact" }}
      />
    </main>
  );
}
