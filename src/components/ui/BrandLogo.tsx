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
          ? "focus-visible:ring-[#269A91]"
          : "focus-visible:ring-[#123C46]"
      }`}
      aria-label="Design Irrigation Home"
    >
      <div
        className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-0.5 transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "ring-2 ring-[#269A91]/80 shadow-[0_6px_18px_rgba(18,60,70,0.28)]"
            : "ring-2 ring-[#123C46]/20 shadow-[0_4px_14px_rgba(18,60,70,0.1)] group-hover:ring-[#176B70]/60"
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
            isLight ? "text-white" : "text-[#123C46]"
          }`}
        >
          Design{" "}
          <span className={isLight ? "text-[#8BCBC1]" : "text-[#176B70]"}>
            Irrigation
          </span>
        </span>
      </div>
    </Link>
  );
}
