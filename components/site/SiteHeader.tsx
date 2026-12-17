"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import PillNav from "@/components/bits/PillNav";
import s from "./siteHeader.module.css";

/**
 * The site header: wordmark, the pill menu in the middle, Contact on the right.
 * Used by every public page (app/(site)/layout.tsx).
 */

const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  // The section the visitor is in.
  const active =
    NAV.find((n) => {
      if (n.href === "/") return pathname === "/";
      return pathname === n.href || pathname.startsWith(`${n.href}/`);
    })?.href ?? "";

  return (
    <header className={s.top}>
      <Link href="/" className={s.brand} aria-label="Artors home">
        <Image
          src="/artors-wordmark.png"
          alt="Artors"
          width={391}
          height={96}
          priority
        />
      </Link>
      {/* PillNav collapses to a menu button when it does not fit its parent,
          so it gets a slot of its own: measured against the whole header it
          would count the logo and the button as free space. */}
      <div className={s.navSlot}>
        <PillNav
          items={NAV}
          activeHref={active}
          linkComponent={Link}
          theme="light"
          size="md"
          surface="glass"
          itemStyle="plain"
          indicator="dot"
          hoverEffect="glide"
          highlightColor="#2b5cff"
          ariaLabel="Primary"
        />
      </div>
      <Link href="/contact" className={s.contact}>
        Contact Us
      </Link>
    </header>
  );
}
