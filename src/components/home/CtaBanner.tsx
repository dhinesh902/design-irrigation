import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  heading?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
}

export function CtaBanner({
  heading = "Let's Build a Smarter Irrigation Future.",
  description = "Connect with our team to discover the right irrigation solution for your needs.",
  buttonText = "Contact Our Team",
  buttonHref = "/contact",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#14532D] py-20 text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/cta-landscape.jpg"
          alt="Irrigated sustainable green landscape"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E3820]/95 via-[#14532D]/90 to-[#168AAD]/70" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={buttonHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#22A447] px-7 py-3.5 text-base font-semibold text-white shadow-lg hover:bg-[#1b8a3b] transition-colors"
          >
            {buttonText}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-base font-semibold text-white hover:bg-white hover:text-[#14532D] transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
