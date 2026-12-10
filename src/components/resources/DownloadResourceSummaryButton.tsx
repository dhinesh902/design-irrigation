"use client";

import { FileDown, Check } from "lucide-react";
import { useState } from "react";
import type { ResourceItem } from "@/data/resources";

export function DownloadResourceSummaryButton({
  resource,
}: {
  resource: ResourceItem;
}) {
  const [downloaded, setDownloaded] = useState(false);

  if (!resource.downloadableSummary) return null;

  const handleDownload = () => {
    const content = [
      "DESIGN IRRIGATION — RESOURCE DOCUMENT BRIEF",
      "=============================================",
      `Title: ${resource.title}`,
      `Category: ${resource.category}`,
      "",
      "SUMMARY",
      "-------",
      resource.summary,
      "",
      "DOCUMENT NOTES",
      "--------------",
      resource.downloadableSummary,
      "",
      ...resource.sections.flatMap((s) => [
        s.heading.toUpperCase(),
        "-".repeat(s.heading.length),
        s.body,
        "",
      ]),
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${resource.slug}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex items-center gap-2 rounded-lg bg-[#168AAD] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#137493] transition-colors"
    >
      {downloaded ? (
        <>
          <Check className="h-4 w-4" />
          Summary Downloaded
        </>
      ) : (
        <>
          <FileDown className="h-4 w-4" />
          Download Document Brief
        </>
      )}
    </button>
  );
}
