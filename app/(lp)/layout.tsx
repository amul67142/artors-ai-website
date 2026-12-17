import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Inter } from "next/font/google";
import "../globals.css";
import { SITE_URL } from "@/lib/seo/site";

/**
 * Root layout for advertising landing pages.
 *
 * A landing page has one job, so it carries none of the site chrome: no menu,
 * no footer columns, no chat. Each page brings its own slim header and footer.
 *
 * Google Ads conversion tracking is off until two values are set in the
 * environment (they are public IDs, not secrets):
 *   NEXT_PUBLIC_GOOGLE_ADS_ID          e.g. AW-123456789
 *   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL  the conversion label for "lead form sent"
 * With no ID, no Google script is loaded at all.
 */
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        {ADS_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ADS_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
