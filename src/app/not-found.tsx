import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#FAF8F2] px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#607D4F]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#2F462F] sm:text-4xl">
        We Could Not Find That Page
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#5A6558]">
        The irrigation guide, product, or page you requested may have moved.
        Return home or explore our product catalog.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-[#ECC95B] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1D2D1B] hover:bg-[#F5D673]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center rounded-md border border-[#E6E2D5] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#2F462F] hover:border-[#2F462F]"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
