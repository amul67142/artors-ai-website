import type { Metadata } from "next";
import { PageHero, Closing } from "@/components/kit";
import Button from "@/components/ui/Button";
import Products from "@/components/products/Products";

export const metadata: Metadata = {
  alternates: { canonical: "/products" },
  title: "Products | Artors",
  description:
    "What Artors builds and runs: an AI calling agent, a WhatsApp agent, 3D booking for property developers, AR and VR solutions, and AI video.",
};

export default function ProductsPage() {
  return (
    <main id="main">
      <PageHero title="Ready to work," tone="built around you." sub="Five things we set up, run and shape to your business.">
        <Button href="/contact" label="Book a Free Demo" arrow />
      </PageHero>
      <Products />
      <Closing />
    </main>
  );
}
