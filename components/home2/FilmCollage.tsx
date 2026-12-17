"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Button from "@/components/ui/Button";
import AnimatedContent from "@/components/bits/AnimatedContent";
import FadeContent from "@/components/bits/FadeContent";
import { useLive } from "./Visuals";
import f from "./film.module.css";

/**
 * AI content: a collage of short clips cut like a film reel.
 *
 * The clips are AI-generated STOCK footage under a free commercial licence
 * (sources in docs/REEL-SOURCES.md), standing in for the styles we produce. The caption under the collage says
 * so; keep it until the clips are replaced with our own work.
 *
 * Performance: a clip has no `src` until its tile is near the screen, and it
 * plays only while the tile is visible. Files are short, muted and small.
 */

type Clip = {
  /** File name in /public/reel, without extension (.mp4 and .webp poster). */
  file: string;
  label: string;
  /** Grid area, see film.module.css. */
  area: string;
  /** Object position, when the subject is not centred. */
  focus?: string;
};

const CLIPS: Clip[] = [
  { file: "noir", label: "Brand films", area: "a" },
  { file: "beauty", label: "Beauty ads", area: "b", focus: "50% 20%" },
  { file: "astronaut", label: "Characters", area: "c" },
  { file: "knight", label: "Sci-fi", area: "d" },
  { file: "reef", label: "Worlds", area: "e" },
  { file: "drivein", label: "Story ads", area: "f" },
  { file: "digital", label: "Reels", area: "g" },
];

/** Loads a muted clip when it comes near the screen and plays it only while visible. */
export function LazyClip({ file, focus, className }: { file: string; focus?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Reduced motion, or a visitor saving data: the poster frame is enough.
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const load = () => {
      if (!video.getAttribute("src")) video.src = `/reel/${file}.mp4`;
    };
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        load();
        near.disconnect();
      },
      { rootMargin: "300px 0px" },
    );
    const visible = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        load();
        void video.play().catch(() => {});
      } else video.pause();
    });
    near.observe(video);
    visible.observe(video);
    return () => {
      near.disconnect();
      visible.disconnect();
    };
  }, [file]);

  return (
    <video
      ref={ref}
      className={className}
      style={focus ? { objectPosition: focus } : undefined}
      poster={`/reel/${file}.webp`}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}

/** Running timecode, written straight to the DOM so nothing re-renders. */
function Timecode({ live }: { live: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const frames = useRef(0);
  useEffect(() => {
    if (!live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      frames.current += 3; // 24 fps, refreshed 8 times a second
      const n = frames.current;
      const two = (v: number) => String(v).padStart(2, "0");
      if (ref.current) {
        ref.current.textContent = `00:${two(Math.floor(n / 1440) % 60)}:${two(Math.floor(n / 24) % 60)}:${two(n % 24)}`;
      }
    }, 125);
    return () => clearInterval(id);
  }, [live]);
  return (
    <span ref={ref} className={f.timecode}>
      00:00:00:00
    </span>
  );
}

export default function FilmCollage() {
  const [ref, live] = useLive<HTMLDivElement>();
  return (
    <div ref={ref} className={f.reel} data-live={live || undefined}>
      <AnimatedContent className={f.grid} stagger={0.09} distance={46} duration={0.95} threshold={0.1}>
        {CLIPS.map((clip) => (
          <figure key={clip.file} className={f.tile} data-area={clip.area} style={{ gridArea: clip.area } as CSSProperties}>
            <LazyClip file={clip.file} focus={clip.focus} className={f.clip} />
            <span className={f.grain} aria-hidden="true" />
            {clip.area === "a" && (
              <span className={f.finder} aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <span className={f.rec}>Rec</span>
                <Timecode live={live} />
              </span>
            )}
            <figcaption>{clip.label}</figcaption>
          </figure>
        ))}
      </AnimatedContent>
      <FadeContent duration={0.8} className={f.foot}>
        <p>AI-generated stock clips, shown to illustrate the styles we produce.</p>
        <Button href="/services/content-video" label="See AI content and video" variant="invert" arrow />
      </FadeContent>
    </div>
  );
}

/** AR/VR card: a headset clip with a tracking frame that settles on things. */
export function XrVisual() {
  const [ref, live] = useLive<HTMLDivElement>();
  return (
    <div ref={ref} className={f.xr} data-live={live || undefined} aria-hidden="true">
      <LazyClip file="vr" className={f.xrClip} />
      <span className={f.xrFrame}>
        <i />
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}
