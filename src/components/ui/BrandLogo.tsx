import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
}

export function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 rounded-xl transition-opacity focus:outline-none focus-visible:ring-2 ${
        isLight
          ? "focus-visible:ring-[#0076B6]"
          : "focus-visible:ring-[#26619C]"
      }`}
      aria-label="Design Irrigation Home"
    >
      <div
        className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-0.5 transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "ring-2 ring-[#0076B6]/80 shadow-[0_6px_18px_rgba(38,97,156,0.28)]"
            : "ring-2 ring-[#26619C]/20 shadow-[0_4px_14px_rgba(38,97,156,0.1)] group-hover:ring-[#0076B6]/60"
        }`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full">
          <Image
            src="/di-logo.png"
            alt="Design Irrigation logo"
            fill
            preload
            sizes="48px"
            className="object-cover scale-[1.06]"
          />
        </div>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-extrabold tracking-tight sm:text-[19px] ${
            isLight ? "text-white" : "text-[#0F172A]"
          }`}
        >
          Design{" "}
          <span className={isLight ? "text-[#CBE3F2]" : "text-[#0076B6]"}>
            Irrigation
          </span>
        </span>
      </div>
    </Link>
  );
}
