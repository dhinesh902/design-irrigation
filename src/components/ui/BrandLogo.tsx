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
      <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-[#14532D] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* Water droplet silhouette */}
          <path
            d="M18 4C18 4 8.5 14.5 8.5 21.5C8.5 26.7467 12.7533 31 18 31C23.2467 31 27.5 26.7467 27.5 21.5C27.5 14.5 18 4 18 4Z"
            fill="#168AAD"
            fillOpacity="0.28"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          {/* Precision leaf / spray arc */}
          <path
            d="M13.5 22.5C15 18 19 15.5 23.5 16C22 21 18.5 24 13.5 22.5Z"
            fill="#22A447"
          />
          {/* Subtle highlight arc */}
          <path
            d="M13 18.5C14 15.5 16 13.2 18 11"
            stroke="#E0F2FE"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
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
