import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import { PageHero, Reveal, Fade, kit } from "@/components/kit";
import { security } from "@/lib/content/security";
import { company } from "@/lib/content/company";
import sec from "./security.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/security" },
  title: "Security & data handling | Artors",
  description:
    "Where your data sits, who can reach it, our position on the DPDP Act, what happens to call recordings, and what you take with you if we part ways.",
};

export default function SecurityPage() {
  return (
    <main id="main">
      <PageHero
        title={security.statement}
        sub={security.intro}
      />

      <section className={kit.sec} style={{ paddingTop: 0 }}>
        <div className={kit.wrap}>
          <Reveal className={sec.commitments} stagger={0.08} distance={30} duration={0.8}>
            {security.sections.map((section, i) => (
              <div key={section.heading} className={sec.commitment}>
                <span className={sec.commitNo}>0{i + 1}</span>
                <h2 className={sec.commitTitle}>{section.heading}</h2>
                {section.body.map((para) => (
                  <p key={para.slice(0, 40)} className={sec.commitBody}>
                    {para}
                  </p>
                ))}
              </div>
            ))}
          </Reveal>

          <Fade duration={0.9} delay={0.2}>
            <div className={sec.closing}>
              <p className={sec.closingText}>{security.closing}</p>
              <p className={sec.closingContact}>
                Security contact:{" "}
                <a href={`mailto:${company.email}`} className={sec.inlineLink}>
                  {company.email}
                </a>
              </p>
              <Button href="/contact" label="Book a consultation call" arrow />
            </div>
          </Fade>
        </div>
      </section>
    </main>
  );
}
