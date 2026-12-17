import type { Metadata } from "next";
import Booking3D from "@/components/lp/Booking3D";
import { company, addressLine, phoneDisplay, whatsappUrl } from "@/lib/content/company";

/**
 * Landing page for Google Ads: the 3D booking viewer for property developers.
 * One action only: book a demo. Kept out of search so it does not compete
 * with the main site's pages.
 */
export const metadata: Metadata = {
  title: "3D Booking Viewer for Real Estate Projects | Book a Demo | Artors",
  description:
    "Let buyers explore your project in 3D, pick a flat and see price and availability, in any browser. Book a free 20-minute demo.",
  alternates: { canonical: "/3d-booking" },
  robots: { index: false, follow: true },
};

export default function ThreeDBookingLanding() {
  return (
    <Booking3D
      contact={{
        phone: company.phone,
        phoneDisplay: phoneDisplay(),
        whatsappUrl: whatsappUrl("Hi, I would like a demo of the 3D booking viewer."),
        email: company.email,
        address: addressLine(),
      }}
    />
  );
}
