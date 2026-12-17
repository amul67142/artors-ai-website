"use client";

import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import AnimatedContent from "@/components/bits/AnimatedContent";
import { CallVisual, ChatVisual, TowerVisual } from "@/components/home2/Visuals";
import { LazyClip, XrVisual } from "@/components/home2/FilmCollage";
import s from "./products.module.css";

/**
 * /products: one row per product, picture first. The pictures are the same
 * live visuals as the homepage cards, given more room.
 *
 * `id` is the anchor for direct links, e.g. /products#ar-vr.
 */
type Product = {
  id: string;
  name: string;
  line: string;
  points: string[];
  cta: { label: string; href: string };
  visual: ReactNode;
  note?: string;
};

const PRODUCTS: Product[] = [
  {
    id: "calling-agent",
    name: "AI calling agent",
    line: "Calls new leads in their own language, qualifies them and books the next step on the same call.",
    points: ["English, Hindi, Hinglish", "Books on the call", "Hands over to a person"],
    cta: { label: "How it works", href: "/services/conversational-ai" },
    visual: <CallVisual />,
  },
  {
    id: "whatsapp-agent",
    name: "WhatsApp agent",
    line: "Answers questions, shares prices and takes bookings, day and night.",
    points: ["Replies day and night", "Sends files and prices", "Passes on serious enquiries"],
    cta: { label: "How it works", href: "/services/conversational-ai" },
    visual: <ChatVisual />,
  },
  {
    id: "3d-booking",
    name: "3D Booking",
    line: "For property developers: buyers pick a flat on a 3D tower and see live availability.",
    points: ["Opens in any browser", "Live availability", "360° walkthrough"],
    cta: { label: "Watch the demo", href: "/3d-booking" },
    visual: <TowerVisual />,
  },
  {
    id: "ar-vr",
    name: "AR and VR solutions",
    line: "Let people step inside a place or try a product before it is in front of them.",
    points: ["Virtual tours", "Product try-outs", "Training"],
    cta: { label: "Talk to us", href: "/contact" },
    visual: <XrVisual />,
  },
  {
    id: "ai-video",
    name: "AI video",
    line: "Brand films, product films and reels, generated with AI from script to final cut.",
    points: ["Brand films", "Product films", "Reels and Shorts"],
    cta: { label: "See AI content and video", href: "/services/content-video" },
    visual: (
      <div className={s.trio}>
        <LazyClip file="noir" className={s.clip} />
        <LazyClip file="beauty" focus="50% 20%" className={s.clip} />
        <LazyClip file="knight" className={s.clip} />
      </div>
    ),
    note: "AI-generated stock clips, shown to illustrate the style.",
  },
];

export default function Products() {
  return (
    <section className={s.section}>
      {PRODUCTS.map((p) => (
        <AnimatedContent key={p.id} distance={46} duration={0.9} threshold={0.12}>
          <article id={p.id} className={s.row}>
            <div className={s.panel}>{p.visual}</div>
            <div className={s.copy}>
              <h2>{p.name}</h2>
              <p>{p.line}</p>
              <ul>
                {p.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Button href={p.cta.href} label={p.cta.label} variant="ghost" arrow />
              {p.note && <small>{p.note}</small>}
            </div>
          </article>
        </AnimatedContent>
      ))}
    </section>
  );
}
