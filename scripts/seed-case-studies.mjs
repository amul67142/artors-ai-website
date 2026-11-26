/**
 * Seeds the first two real case studies.
 *
 *   npm run seed:cases
 *
 * Source: the campaign report of 26 Nov 2026 (AI calling + WhatsApp nurture on
 * cold and not-picked leads). Every figure below is copied from that report;
 * nothing is rounded up, projected or combined into a number the report does
 * not itself state.
 *
 * Editorial rules, on top of docs/PLAN.md §2:
 *   - No lead is named and no phone number appears. The report has both; the
 *     site gets neither.
 *   - A site visit is "booked", never "done" — the report was written the day
 *     the calls were made.
 *   - Platform cost is left out. It is a few hundred rupees of call minutes,
 *     not what the engagement costs a client, and printing it would mislead in
 *     both directions.
 *   - Each study says what the system did NOT do. Small samples, one-day runs;
 *     the page should read like a measurement, not a brochure.
 *
 * Upserts on slug. A new row is inserted UNPUBLISHED, and an update never
 * touches `published` — publishing is done by a person in Admin → Case
 * studies, not by re-running a script.
 */
import mysql from "mysql2/promise";

const STUDIES = [
  {
    slug: "eldeco-skywalk-ai-calling-cold-leads",
    title: "Three site visits from 83 leads the sales team had stopped calling",
    clientName: "Eldeco Skywalk",
    industry: "Real estate",
    summary:
      "An AI voice agent re-called 83 Eldeco Skywalk enquiries that had never picked up or had gone silent. In one day it reached 60 of them, held 30 conversations and booked three site visits, with a WhatsApp follow-up after every call.",
    metrics: [
      { label: "Site visits booked", value: "3" },
      { label: "Leads reached", value: "60 of 83" },
      { label: "Connect rate, first try to third", value: "36% → 79%" },
      { label: "Time taken", value: "1 day" },
    ],
    challenge: `Eldeco Skywalk's lead sheet held 83 enquiries that nobody was working any more. 51 had never answered a call. The other 32 had picked up once and then gone silent. The sales team had moved on to fresher leads, which is the sensible thing for a person to do, and it is also how enquiries that were paid for go cold.

The question was narrow. Is there anything left in a list like this, and can it be found without spending a salesperson's week on it?`,
    solution: `An AI voice agent, Riya, called every lead on the list in Hindi, up to three times, an hour apart. She asks for the lead by name, waits for the answer, then asks for two minutes. Anyone who says they are busy is offered a fixed callback time instead of a pitch. She says she is an AI assistant.

Every call ends with the right WhatsApp message, sent automatically. A missed call gets a note that an advisor tried to reach them, with a button to ask for details. A lead graded hot or warm gets the brochure follow-up. The lead sheet is checked first, so someone dialled three times still gets the message once.`,
    outcome: `On 26 November 2026: 112 call attempts, 89 connected. 60 of the 83 leads picked up at least once and 30 held a conversation. Three booked a site visit, one more was warm, and seven asked to be called back at a time they named. Total talk time was under 27 minutes.

Retries did most of the work. The connection rate was 36% on the first attempt and 79% after two more, an hour apart. A person rarely makes the third call to a number that has ignored two. The system always does.

The WhatsApp follow-ups carried it further. Of 43 missed-call messages, 35 were delivered and two leads tapped to ask for details. Both leads who received the hot-lead follow-up tapped to ask for the price sheet.

What it did not do. Half the people who picked up said nothing or hung up within seconds. Six said they were no longer interested, and one hung up on hearing it was an AI. The seven callbacks still needed a person to make them. One lead who had asked for a price sheet on WhatsApp had stopped looking by the time he was called two days later. The system finds the buyers left in a cold list. It does not replace the fast human follow-up that closes them.`,
    sortOrder: 1,
  },
  {
    slug: "narendra-technopark-ai-calling-whatsapp",
    title: "Finding the industrial buyers in 78 leads that had gone nowhere",
    clientName: "Narendra Technopark",
    industry: "Industrial real estate",
    summary:
      "An AI voice agent called 78 Narendra Technopark leads that had not answered, had said no, or had never been called. One agreed to register and got the link on WhatsApp automatically. Another, with a budget of about ₹5 Cr, asked for a senior's call. A WhatsApp campaign to cold industrial data added four requests for price and layout.",
    metrics: [
      { label: "Leads called", value: "78" },
      { label: "Buyers identified", value: "3" },
      { label: "Connect rate with retries, run 2", value: "46% → 85%" },
      { label: "Price requests from cold WhatsApp", value: "4" },
    ],
    challenge: `Narendra Technopark sells industrial plots. Its lead sheet had 78 enquiries the sales team had not converted: some had never picked up, some had said they were not interested, and some had never been called at all. Fake entries and leads already in follow-up were left out.

The buyers are business owners looking for land for a production unit, with budgets stated in crores. The list is small, so one recovered lead matters.`,
    solution: `An AI voice agent, Priya, called the list on 24 November 2026. The first run was stopped after 29 leads to fix the script. The remaining 49 were called in a second run the same day, and unanswered numbers were retried.

The follow-up is automatic. When a lead agrees to register, the registration link goes out on WhatsApp without anyone sending it. A missed call triggers a message saying an advisor tried to reach them. When one lead replied "Call me now", Priya called back.

Alongside the calls, a WhatsApp campaign went to cold industrial data: businesses that had never enquired.`,
    outcome: `Across both runs, 79 of 142 call attempts connected. In the second run the connection rate went from 46% to 85% with retries an hour apart. Most connected calls were short, 16 to 18 seconds on average.

Three buyers came out of it. One, looking for about 1,000 sq yd for an auto-component unit, agreed to register and was sent the link. One, looking at an 836 sq yd plot with a budget of about ₹5 Cr, asked a specific question about the cancellation terms and wanted a senior to call him the next day. A third wants about 1,000 sq yd as an investment and is deciding on another purchase first.

The missed-call WhatsApp went to 49 people. 48 received it, 23 read it and two replied. The cold-data campaign was delivered to 968 numbers and read by 530, and four replied asking for price and layout.

What it did not do. The registration link was sent; whether the registration completes is the sales team's follow-up, not something the call can claim. About 450 cold-data messages were held back on the first day by WhatsApp's own limit on marketing messages, and around 240 numbers on the list were not on WhatsApp at all.`,
    sortOrder: 2,
  },
];

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const conn = await mysql.createConnection(url);
let inserted = 0;
let updated = 0;

for (const s of STUDIES) {
  for (const [field, max] of [["slug", 140], ["title", 200], ["clientName", 140], ["industry", 80], ["summary", 400]]) {
    if (s[field].length > max) {
      console.error(`${s.slug}: ${field} is ${s[field].length} chars, limit ${max}`);
      process.exit(1);
    }
  }

  const values = [s.title, s.clientName, s.industry, s.summary, s.challenge, s.solution, s.outcome, JSON.stringify(s.metrics), s.sortOrder];
  const [rows] = await conn.query("SELECT id FROM case_studies WHERE slug = ?", [s.slug]);

  if (rows.length) {
    await conn.query(
      `UPDATE case_studies SET title=?, client_name=?, industry=?, summary=?, challenge=?, solution=?,
       outcome=?, metrics=?, sort_order=? WHERE slug=?`,
      [...values, s.slug],
    );
    updated++;
  } else {
    await conn.query(
      `INSERT INTO case_studies
       (title, client_name, industry, summary, challenge, solution, outcome, metrics, sort_order, slug, published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`,
      [...values, s.slug],
    );
    inserted++;
  }
}

const [all] = await conn.query("SELECT id, slug, published FROM case_studies ORDER BY sort_order");
console.log(`case studies — ${inserted} new (unpublished), ${updated} updated`);
for (const r of all) console.log(`  #${r.id} ${r.published ? "LIVE " : "draft"} /work/${r.slug}`);
await conn.end();
