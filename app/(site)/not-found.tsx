import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Closing, Reveal, kit } from "@/components/kit";
import { navItems } from "@/lib/content/nav";
import lib from "@/components/library/library.module.css";

/**
 * 404 — SEO-AUDIT.md Phase 1.7.
 *
 * Unknown paths already returned a correct 404 status; what they rendered was
 * Next's bare default, with no navigation and no way back. A 404 is a real
 * landing page — often the first thing a visitor sees after a stale link from
 * a search result — so it carries the nav and the same CTA as everywhere else.
 *
 * Lives inside (site) so it inherits the marketing header and footer. The
 * admin group has its own root layout and is deliberately excluded.
 */

export const metadata: Metadata = {
  title: "Page not found | Artors",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main">
      <PageHero
        title="That page isn't here."
        sub="The link may be old, or the address may have a typo. Everything else is still where it was."
      />

      <section className={kit.sec} style={{ paddingTop: 0 }}>
        <div className={kit.wrap}>
          <Reveal className={lib.grid3} stagger={0.08} distance={28} duration={0.8}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${lib.card} ${lib.textCard}`}
              >
                <h3 className={lib.cardTitle}>{item.label}</h3>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <Closing />
    </main>
  );
}
