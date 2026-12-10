import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F5F8F5] px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#168AAD]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#14532D] sm:text-4xl">
        We Could Not Find That Page
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#4B5563]">
        The irrigation guide, product, or page you requested may have moved.
        Return home or explore our product catalog.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3F22]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center rounded-lg border border-[#D4E2D6] bg-white px-5 py-2.5 text-sm font-semibold text-[#14532D] hover:border-[#14532D]"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
