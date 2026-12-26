import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore Design Irrigation's site gallery showcasing completed sprinkler test runs, drip irrigation networks, and landscape commissions.",
};

export default function GalleryPage() {
  return (
    <>
      <GalleryClient />
      <CtaBanner />
    </>
  );
}
