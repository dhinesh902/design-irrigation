interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] ${
            light ? "text-[#CBE3F2]" : "text-[#0076B6]"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              light ? "bg-[#0076B6]" : "bg-[#0076B6]"
            }`}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={`font-heading text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#0F172A]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-white/85" : "text-[#0F172A]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
