import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, Head, Closing, Reveal, Fade } from "@/components/kit";
import { kit } from "@/components/kit";
import ServiceFlow from "@/components/services/ServiceFlow";
import CaseStudies from "@/components/sections/CaseStudies";
import { getCaseStudies, getClientMarks } from "@/lib/content/db";
import { work, workAssets } from "@/lib/content/work";
import w from "./work.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work | Artors",
  description:
    "Client case studies with their real numbers, and one system shown end to end: the transcript and the workflow behind it.",
};

export default async function WorkPage() {
  const [studies, marks] = await Promise.all([getCaseStudies(), getClientMarks()]);
  const { run } = work;

  return (
    <main id="main">
      <PageHero
        title="Real campaigns."
        tone="Real numbers."
        sub="Each case study below is a real campaign with its real counts, including what the system did not do."
      />

      {/* ---- published case studies ---- */}
      <section className={kit.sec}>
        <div className={kit.wrap}>
          <Head a="Case studies" />
          <CaseStudies studies={studies} marks={marks} />
        </div>
      </section>

      {/* ---- recorded demonstration ---- */}
      <section className={kit.sec} aria-labelledby="run-heading">
        <div className={kit.wrap}>
          <Head
            a="One call. Five steps."
            b="Zero human minutes."
            sub="A recorded demonstration of the calling agent, shown end to end."
          />

          {/* Workflow card full width */}
          <Fade duration={0.9} delay={0.2}>
            <div className={w.flowCard}>
              <h3 className={w.flowTitle}>The workflow behind the call</h3>
              <ServiceFlow
                steps={run.flow}
                title={run.flowTitle}
                ariaLabel={`Workflow: ${run.flow.map((f) => f.label).join(", ")}.`}
              />
              {workAssets.workflowImageUrl && (
                <Image
                  src={workAssets.workflowImageUrl}
                  alt="The n8n workflow behind this call, showing every node."
                  width={1600}
                  height={900}
                  className={w.flowShot}
                  sizes="(min-width: 810px) 1100px, 100vw"
                  unoptimized
                />
              )}
            </div>
          </Fade>

          {/* Transcript + recording side by side */}
          <div className={w.demo}>
            <Reveal distance={40} duration={0.9}>
              <div className={w.chatCard}>
                <div className={w.chatHeader}>
                  <span className={w.chatDot} aria-hidden="true" />
                  <span>{run.title}</span>
                </div>
                <ol className={w.chatLines}>
                  {run.transcript.map((line) => (
                    <li
                      key={line.t}
                      className={
                        line.who === "Agent" ? w.msgOut : w.msgIn
                      }
                    >
                      <span className={w.msgWho}>{line.who}</span>
                      <span className={w.msgBubble}>{line.text}</span>
                    </li>
                  ))}
                </ol>
                <div className={w.chatActions}>
                  {run.actions.map((a) => (
                    <span key={a} className={w.chip}>
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Side column: recording + honesty note */}
            <div className={w.demoSide}>
              {workAssets.recordingUrl && (
                <Fade duration={0.9} delay={0.35}>
                  <div className={w.audioCard} role="group" aria-label="Call recording">
                    <span className={w.audioDot} aria-hidden="true" />
                    <audio controls preload="none" src={workAssets.recordingUrl}>
                      Your browser cannot play audio.
                    </audio>
                  </div>
                </Fade>
              )}
              <p className={w.honesty}>{work.honesty}</p>
            </div>
          </div>
        </div>
      </section>

      <Closing
        headline="Want the same result measured on your numbers?"
        sub="We scope it on one call."
        cta={{ label: "Book a free strategy call", href: "/contact" }}
      />
    </main>
  );
}
