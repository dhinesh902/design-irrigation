import type { Metadata } from "next";
import { BlogCatalogClient } from "@/components/blog/BlogCatalogClient";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Blog & Engineering Insights",
  description:
    "Technical irrigation guides, water conservation insights, drip network engineering notes, and smart automation tips from Design Irrigation.",
};

export default function BlogPage() {
  return (
    <>
      <BlogCatalogClient />
      <CtaBanner />
    </>
  );
}
