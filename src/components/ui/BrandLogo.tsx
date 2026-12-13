import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
}

export function BrandLogo({
  variant = "dark",
  showTagline = false,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22A447] rounded-md"
      aria-label="Design Irrigation Home"
    >
      <div
        className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-full shadow-sm transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "ring-2 ring-white/25 bg-white"
            : "ring-1 ring-[#14532D]/15 bg-white"
        }`}
      >
        <Image
          src="/di-logo.png"
          alt="Design Irrigation logo"
          fill
          priority
          sizes="44px"
          className="object-cover scale-[1.06]"
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-heading text-lg font-bold tracking-tight ${
            isLight ? "text-white" : "text-[#14532D]"
          }`}
        >
          Design<span className="text-[#22A447]">Irrigation</span>
        </span>
        {showTagline && (
          <span
            className={`text-[11px] font-medium tracking-wider uppercase ${
              isLight ? "text-emerald-100/80" : "text-[#4B5563]"
            }`}
          >
            Smart Water Engineering
          </span>
        )}
      </div>
    </Link>
  );
}
