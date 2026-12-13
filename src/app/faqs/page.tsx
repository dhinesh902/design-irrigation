import type { Metadata } from "next";
import { PolicySplitHero } from "@/components/ui/PolicySplitHero";
import { FaqAccordionClient } from "@/components/faqs/FaqAccordionClient";

export const metadata: Metadata = {
  title: "FAQ's — Automatic Sprinkler Systems",
  description:
    "Frequently Asked Questions about owning an automatic sprinkler system: water savings, system components, contractor selection, costs, and smart controller operation.",
};

export default function FaqsPage() {
  return (
    <div className="bg-[#F5F8F5]">
      <PolicySplitHero
        eyebrow="Company Policies & Help"
        titlePrefix="Frequently Asked"
        titleAccent="Questions"
        description="Explore practical answers on the advantages, components, installation, cost factors, and operation of an automatic sprinkler system."
        activeTab="faqs"
      />

      <FaqAccordionClient />
    </div>
  );
}
