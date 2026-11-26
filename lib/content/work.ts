/**
 * /work — the proof page. Published client case studies come first (Admin →
 * Case studies); under them, one demonstration shown end to end and labelled
 * as a demonstration. The copy below is written for that order.
 * The recording file and the n8n screenshot are slots until supplied
 * (docs/PLAN.md §7); the transcript below is the scripted demo call.
 */

/**
 * Assets for the sample run. Both are EMPTY on purpose.
 *
 * The page used to print "Recording file drops in here" and "The n8n build
 * screenshot sits here once exported" to visitors — internal notes leaking
 * onto a public page that is meant to be the site's proof. Each slot now
 * renders only when its asset exists, and nothing at all until then.
 *
 * Fill with a path under /public, or an /api/media/... key from the admin.
 */
export const workAssets = {
  /** Audio file for the call recording. e.g. "/work/sample-call.mp3" */
  recordingUrl: "",
  /** Screenshot of the n8n workflow. e.g. "/work/n8n-flow.png" */
  workflowImageUrl: "",
} as const;

export const work = {
  label: "Work",
  statement: "Client results with the numbers left in. Then one system, shown end to end.",
  intro:
    "Each case study below is a real campaign with its real counts, including what the system did not do. Under them is a demonstration run of one system: the full transcript and the workflow that produced it.",
  honesty: "Labelled as a demonstration, because that is what it is. The case studies above are the real client runs.",

  run: {
    title: "Clinic receptionist, one call",
    summary: ["5 steps", "85 seconds", "0 human minutes"],
    transcript: [
      { t: "00:00", who: "Caller", text: "Hi, I need to move my appointment to next week." },
      { t: "00:04", who: "Agent", text: "Of course. You're with Dr. Mehra on Thursday at five. Which day suits you?" },
      { t: "00:11", who: "Caller", text: "Tuesday evening, if that's possible." },
      { t: "00:14", who: "Agent", text: "Tuesday 4:30 is open. Shall I book it?" },
      { t: "00:19", who: "Caller", text: "Yes, perfect." },
      { t: "00:22", who: "Agent", text: "Done. Tuesday 4:30. The confirmation is on your WhatsApp. Anything else I can help with?" },
      { t: "00:27", who: "Caller", text: "No, that's all. Thanks." },
    ],
    actions: ["Calendar updated", "WhatsApp confirmation sent", "CRM record closed"],
    flowTitle: "The workflow behind the call",
    flow: [
      { label: "Inbound call", sub: "Voice" },
      { label: "Caller identified", sub: "CRM lookup" },
      { label: "Intent captured", sub: "Reschedule" },
      { label: "Slot booked", sub: "Calendar", highlight: true },
      { label: "Confirmed & logged", sub: "WhatsApp · CRM" },
    ],
  },

  siteLine: "This site runs on the systems we sell. The consultation popup, the form delivery, the follow-up — case study zero.",
} as const;
