import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F2F7FA] px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0076B6]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
        We Could Not Find That Page
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#0F172A]">
        The irrigation guide, product, or page you requested may have moved.
        Return home or explore our product catalog.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-[#0076B6] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#26619C]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center rounded-md border border-[#CBE3F2] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:border-[#26619C]"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
