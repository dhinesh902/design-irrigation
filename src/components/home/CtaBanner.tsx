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
    <section className="relative overflow-hidden bg-[#26619C] py-20 lg:py-24 text-white">
      <div className="absolute inset-0">
        <img
          src="https://media.istockphoto.com/id/638155104/photo/water-sprinklers.jpg?s=612x612&w=0&k=20&c=uD2a0x8RWaDhPizGvvpNSzw5wi8zgAuArrxg166gXkQ="
          alt="Irrigated sustainable green landscape"
          sizes="100vw"
          className="object-cover opacity-35 w-full h-full"
        />
        {/* <div className="absolute inset-0 bg-gradient-to-r from-[#26619C]/90 via-[#26619C]/82 to-[#26619C]/75" /> */}
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="inline-block border-b border-white/55 pb-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
          Partner With Design Irrigation
        </p>
        <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          {description}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={buttonHref}
            className="inline-flex items-center gap-2.5 rounded-md bg-[#0076B6] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.15em] text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#26619C]"
          >
            <span>{buttonText}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-md border border-white/50 bg-white/10 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs transition-all hover:bg-white hover:text-[#0F172A]"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
