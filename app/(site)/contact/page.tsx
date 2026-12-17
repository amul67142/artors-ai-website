import type { Metadata } from "next";
import { PageHero, Fade, kit } from "@/components/kit";
import LeadForm from "@/components/lead/LeadForm";
import { company, addressLine, hasFullAddress, whatsappUrl, phoneDisplay } from "@/lib/content/company";
import c from "./contact.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact | Artors",
  description:
    "Book a free strategy call. Tell us the number you want moved; we reply within a day with a clear next step.",
};

/**
 * The no-JS and direct-visit home of the lead form. Site CTAs open
 * the same form in the consultation popup.
 *
 * The direct-contact block beside it exists because a form alone is a weak
 * signal in Indian B2B — a buyer wants a number they can ring and a place the
 * business actually is. Each line appears only once lib/content/company.ts
 * holds the real value; nothing here is invented.
 */
export default function ContactPage() {
  const wa = whatsappUrl("Hi Artors — I'd like to talk about an AI system for my business.");

  const channels: { label: string; value: string; href?: string; external?: boolean }[] = [
    company.phone
      ? { label: "Phone", value: phoneDisplay(), href: `tel:${company.phone}` }
      : null,
    wa
      ? { label: "WhatsApp", value: "Message us", href: wa, external: true }
      : null,
    { label: "Email", value: company.email, href: `mailto:${company.email}` },
    {
      label: hasFullAddress() ? "Office" : "Based in",
      value: addressLine(),
    },
  ].filter(Boolean) as { label: string; value: string; href?: string; external?: boolean }[];

  return (
    <main id="main">
      <PageHero
        title="Tell us the number"
        tone="you want moved."
        sub="Revenue, cost, hours, response time. We reply within a day with a clear, itemised next step."
      />

      <section className={kit.sec} style={{ paddingTop: 0 }} aria-labelledby="contact-heading">
        <div className={`${kit.wrap} ${c.grid}`}>
          <div className={c.info}>
            <h2 id="contact-heading" className={c.infoTitle}>Get in touch directly</h2>
            <Fade duration={0.9} delay={0.15} className={c.channels}>
              {channels.map((ch) => (
                <div key={ch.label} className={c.channel}>
                  <span className={c.channelLabel}>{ch.label}</span>
                  {ch.href ? (
                    <a
                      href={ch.href}
                      className={c.channelValue}
                      {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {ch.value}
                    </a>
                  ) : (
                    <span className={c.channelValue}>{ch.value}</span>
                  )}
                </div>
              ))}
            </Fade>
          </div>

          <Fade duration={0.9} delay={0.25} className={c.formWrap}>
            <p className={c.formKicker}>Free strategy call</p>
            <LeadForm />
          </Fade>
        </div>
      </section>
    </main>
  );
}
