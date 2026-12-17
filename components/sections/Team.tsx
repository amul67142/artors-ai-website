import Image from "next/image";
import { getTeam } from "@/lib/content/db";
import { Head, Reveal, kit } from "@/components/kit";
import t from "./team.module.css";

/**
 * "Who you'll work with" on /about — managed in Admin -> Founders & team.
 *
 * Point 3 of the trust layer in docs/PLAN.md §2: named humans with real
 * photos, because an anonymous agency in this category reads as a scam.
 *
 * With nobody published it falls back to the unattributed statement about how
 * the work is staffed. That is a true claim about the operating model, so it
 * is safe to show — unlike a placeholder name or a stock portrait, which would
 * be fabricated proof and is exactly what §2 rules out.
 */

export default async function Team() {
  const people = await getTeam();

  return (
    <section className={kit.sec} aria-labelledby="founder-heading">
      <div className={kit.wrap}>
        <Head a="Who you'll work with" />

        {people.length === 0 ? (
          <Reveal distance={36} duration={0.9}>
            <div className={t.card}>
              <div className={t.portrait}>Founder photo</div>
              <div className={t.info}>
                <p className={t.name}>Founder</p>
                <p className={t.role}>Founder · Artors</p>
                <p className={t.bio}>
                  The person who scopes your system on the first call is the person who designs it,
                  builds it and stays on it. No account managers, no junior handoffs.
                </p>
              </div>
            </div>
          </Reveal>
        ) : (
          <Reveal className={t.grid} stagger={0.12} distance={36} duration={0.9}>
            {people.map((person) => (
              <div key={person.id} className={t.card}>
                <div className={t.portrait}>
                  {person.photoUrl ? (
                    <Image
                      src={person.photoUrl}
                      alt={person.name}
                      fill
                      sizes="(min-width: 810px) 220px, 160px"
                      className={t.portraitImg}
                      unoptimized
                    />
                  ) : (
                    "Photo"
                  )}
                </div>
                <div className={t.info}>
                  <p className={t.name}>{person.name}</p>
                  {person.role && (
                    <p className={t.role}>
                      {person.role}
                      {person.isFounder && !/founder/i.test(person.role) ? " · Founder" : ""}
                    </p>
                  )}
                  {person.bio && (() => {
                  const sentences = person.bio.match(/[^.!?]+[.!?]+/g) ?? [person.bio];
                  const lead = sentences.slice(0, 2).join("").trim();
                  const rest = sentences.slice(2).join("").trim();
                  if (!rest) return <p className={t.bio}>{person.bio}</p>;
                  return (
                    <>
                      <p className={t.bio}>{lead}</p>
                      <details className={t.more}>
                        <summary className={t.moreTrigger}>Read more</summary>
                        <p className={t.bio}>{rest}</p>
                      </details>
                    </>
                  );
                })()}
                  {(person.linkedinUrl || person.email) && (
                    <p className={t.links}>
                      {person.linkedinUrl && (
                        <a href={person.linkedinUrl} target="_blank" rel="noopener noreferrer">
                          LinkedIn
                        </a>
                      )}
                      {person.email && <a href={`mailto:${person.email}`}>{person.email}</a>}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
