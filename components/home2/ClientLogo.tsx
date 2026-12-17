"use client";

import { useEffect, useState } from "react";
import s from "./home2.module.css";

/**
 * One client logo, drawn at the same visual size as every other one.
 *
 * Uploaded logo files are not comparable as they come: one is cropped tight
 * to the artwork, the next has wide empty margins, so giving them all the
 * same height makes the tight one look twice as big. This component looks at
 * the pixels once, finds the box the artwork actually occupies, and scales
 * that box (not the file) so every logo covers about the same area.
 *
 * The outer slot has a fixed size from the first render, so the strip it sits
 * in never changes width when a logo finishes loading.
 */

/** Slot every logo sits in, and the area its artwork is scaled to. */
const SLOT_W = 132;
const SLOT_H = 36;
const TARGET_AREA = 3000; // px², e.g. 100 x 30
const MAX_W = 128;
const MAX_H = 34;

type Fit = {
  /** Size of the visible window on the artwork. */
  w: number;
  h: number;
  /** Size and offset of the whole image behind that window. */
  imgW: number;
  left: number;
  top: number;
};

/** Finds the box that holds the artwork: non-transparent, or unlike the corner colour. */
function inkBox(
  img: HTMLImageElement,
): { x: number; y: number; w: number; h: number } | null {
  const scale = Math.min(1, 320 / img.naturalWidth);
  const cw = Math.max(1, Math.round(img.naturalWidth * scale));
  const ch = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, cw, ch);

  let data: Uint8ClampedArray;
  try {
    data = ctx.getImageData(0, 0, cw, ch).data;
  } catch {
    return null; // tainted canvas: leave the logo as uploaded
  }

  // A file with no transparency is judged against its top-left corner colour.
  const opaque = data[3] > 250;
  const [r0, g0, b0] = [data[0], data[1], data[2]];
  let minX = cw;
  let minY = ch;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const i = (y * cw + x) * 4;
      const ink = opaque
        ? Math.abs(data[i] - r0) +
            Math.abs(data[i + 1] - g0) +
            Math.abs(data[i + 2] - b0) >
          48
        : data[i + 3] > 24;
      if (!ink) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  if (maxX < minX || maxY < minY) return null;
  return {
    x: minX / scale,
    y: minY / scale,
    w: (maxX - minX + 1) / scale,
    h: (maxY - minY + 1) / scale,
  };
}

function fitFor(img: HTMLImageElement): Fit {
  const box = inkBox(img) ?? {
    x: 0,
    y: 0,
    w: img.naturalWidth,
    h: img.naturalHeight,
  };
  const aspect = box.w / box.h;
  let w = Math.sqrt(TARGET_AREA * aspect);
  let h = Math.sqrt(TARGET_AREA / aspect);
  const shrink = Math.min(1, MAX_W / w, MAX_H / h);
  w *= shrink;
  h *= shrink;
  const k = w / box.w; // screen px per image px
  return {
    w,
    h,
    imgW: img.naturalWidth * k,
    left: -box.x * k,
    top: -box.y * k,
  };
}

export default function ClientLogo({
  src,
  name,
  align = "center",
}: {
  src: string;
  name: string;
  /** "left" drops the fixed-width slot so the logo starts at the edge of its container. */
  align?: "center" | "left";
}) {
  const [fit, setFit] = useState<Fit | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (!cancelled && img.naturalWidth > 0) setFit(fitFor(img));
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <span
      className={s.logoSlot}
      style={
        align === "left"
          ? { height: SLOT_H, minWidth: fit ? fit.w : 0 }
          : { width: SLOT_W, height: SLOT_H }
      }
      title={name}
    >
      {fit && (
        <span className={s.logoWindow} style={{ width: fit.w, height: fit.h }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- positioned by hand to crop the margins */}
          <img
            src={src}
            alt={name}
            draggable={false}
            style={{ width: fit.imgW, left: fit.left, top: fit.top }}
          />
        </span>
      )}
    </span>
  );
}
