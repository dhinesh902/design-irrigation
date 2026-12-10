import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ResourcesClient } from "@/components/resources/ResourcesClient";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Resources Center",
  description:
    "Explore Design Irrigation blogs, irrigation guides, product catalogues, technical documents, brochures, news updates, and FAQs.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge & Downloads"
        title="Irrigation Resource Center"
        description="Access practical engineering guides, water conservation articles, technical documents, product catalogues, and frequently asked questions."
        image="/images/resource-guide.jpg"
        breadcrumbs={[{ label: "Resources" }]}
      />

      <ResourcesClient />

      <CtaBanner />
    </>
  );
}
