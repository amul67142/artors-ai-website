import type { Metadata } from "next";
import { PageHero, Closing } from "@/components/kit";
import Services from "@/components/sections/Services";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services | Artors",
  description:
    "Seven AI practices, usually combined: application development, process automation, agents, conversational AI, marketing, content and consulting.",
};

export default function ServicesIndex() {
  return (
    <main id="main">
      <PageHero
        title="Seven practices,"
        tone="usually combined."
        sub="AI application development, process automation, agents, conversational AI, marketing, content and consulting — one team that builds them."
      />
      <Services />
      <Closing />
    </main>
  );
}
