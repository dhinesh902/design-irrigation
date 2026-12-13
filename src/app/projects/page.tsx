import type { Metadata } from "next";
import { ProjectsClient } from "@/components/projects/ProjectsClient";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore Design Irrigation's portfolio of 66 prestigious irrigation projects executed across South India for IT parks, textile mills, universities, hospitals, resorts, and estates.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
