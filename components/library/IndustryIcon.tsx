import type { ReactNode } from "react";
import lib from "./library.module.css";

/** Simple line icons for each industry, drawn in the site's blue. Keyed by industry slug. */
const ICONS: Record<string, ReactNode> = {
  "real-estate": (
    <>
      <rect x="4" y="10" width="8" height="12" rx="1" />
      <rect x="12" y="4" width="8" height="18" rx="1" />
      <line x1="7" y1="13" x2="9" y2="13" />
      <line x1="7" y1="16" x2="9" y2="16" />
      <line x1="15" y1="8" x2="17" y2="8" />
      <line x1="15" y1="11" x2="17" y2="11" />
      <line x1="15" y1="14" x2="17" y2="14" />
    </>
  ),
  healthcare: (
    <>
      <rect x="9" y="4" width="6" height="16" rx="1" />
      <rect x="4" y="9" width="16" height="6" rx="1" />
    </>
  ),
  "retail-d2c": (
    <>
      <path d="M6 8h12l-1.5 12H7.5z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  education: (
    <>
      <path d="M12 4L3 9l9 5 9-5z" />
      <path d="M7 11.5v4.5c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5" />
      <line x1="21" y1="9" x2="21" y2="16" />
    </>
  ),
  "hospitality-local": (
    <>
      <circle cx="12" cy="12" r="8" />
      <line x1="12" y1="7" x2="12" y2="12" />
      <line x1="12" y1="12" x2="16" y2="14" />
    </>
  ),
  "professional-services": (
    <>
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="4" y1="14" x2="20" y2="14" />
    </>
  ),
};

export default function IndustryIcon({ slug }: { slug: string }) {
  return (
    <div className={lib.icon}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {ICONS[slug] ?? <circle cx="12" cy="12" r="6" />}
      </svg>
    </div>
  );
}
