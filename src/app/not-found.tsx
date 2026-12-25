import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#E8F5F1] px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#176B70]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#123C46] sm:text-4xl">
        We Could Not Find That Page
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#3E626A]">
        The irrigation guide, product, or page you requested may have moved.
        Return home or explore our product catalog.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-[#176B70] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#123C46]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center rounded-md border border-[#8BCBC1] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#123C46] hover:border-[#123C46]"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
