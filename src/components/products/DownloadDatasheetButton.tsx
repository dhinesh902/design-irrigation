"use client";

import { FileDown, Check } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/data/products";

export function DownloadDatasheetButton({ product }: { product: Product }) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    const lines = [
      "DESIGN IRRIGATION — PRODUCT TECHNICAL SUMMARY",
      "==============================================",
      `Product Name: ${product.name}`,
      `Model Code: ${product.id.toUpperCase()}`,
      `Category: ${product.categoryName}`,
      "",
      "OVERVIEW",
      "--------",
      product.overview,
      "",
      "KEY FEATURES",
      "------------",
      ...product.keyFeatures.map((f) => `- ${f}`),
      "",
      "TECHNICAL SPECIFICATIONS & CONFIGURATION BASIS",
      "----------------------------------------------",
      ...product.specifications.map((s) => `${s.label}: ${s.value}`),
      "",
      "TYPICAL APPLICATIONS",
      "--------------------",
      ...product.applications.map((a) => `- ${a}`),
      "",
      "NOTE",
      "----",
      product.datasheetSummary,
      "For project-specific hydraulic curves and SKU schedules, please contact Design Irrigation.",
    ];

    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${product.slug}-datasheet.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#14532D] bg-white px-5 py-3 text-sm font-semibold text-[#14532D] hover:bg-[#F5F8F5] transition-colors"
    >
      {downloaded ? (
        <>
          <Check className="h-4 w-4 text-[#22A447]" />
          Datasheet Downloaded
        </>
      ) : (
        <>
          <FileDown className="h-4 w-4" />
          Download Product Datasheet
        </>
      )}
    </button>
  );
}
