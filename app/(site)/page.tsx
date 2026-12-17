import JsonLd from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema, faqSchema } from "@/lib/schema";
import { trail } from "@/lib/seo/breadcrumbs";
import { getClientMarks, getTeam } from "@/lib/content/db";
import { faq } from "@/lib/content/sections";
import Home2, { type Mark } from "@/components/home2/Home2";

/**
 * The homepage. Content is shown as visuals and moved by React Bits
 * components (components/home2); the structured data is unchanged.
 */
export default async function Home() {
  // Founders come from the same collection /about renders, so the Person
  // entity in the graph cannot drift from the page.
  const founders = (await getTeam()).filter((p) => p.isFounder);

  // Client marks come from the database (Admin → Logos). If it is unreachable
  // the logo strip is omitted and result cards show names only.
  let marks: Mark[] = [];
  try {
    marks = (await getClientMarks())
      .filter((m) => m.kind === "client")
      .map((m) => ({ id: String(m.id), name: m.name, logoUrl: m.logoUrl ?? null }));
  } catch {
    marks = [];
  }

  return (
    <>
      <JsonLd schema={[organizationSchema(founders), websiteSchema(), faqSchema(faq.items), trail()]} />
      <Home2 marks={marks} />
    </>
  );
}
