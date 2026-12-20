import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F0F7F9] px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1D5368]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#102D3A] sm:text-4xl">
        We Could Not Find That Page
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#627D89]">
        The irrigation guide, product, or page you requested may have moved.
        Return home or explore our product catalog.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-[#286F85] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#1D5368]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center rounded-md border border-[#D5E5E9] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#102D3A] hover:border-[#102D3A]"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
