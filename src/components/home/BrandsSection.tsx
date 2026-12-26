export function BrandsSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading + Subtle Divider Line */}
        <div className="text-center">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Brands we deal with,
          </h2>
          <div className="mx-auto mt-3.5 h-[2px] w-16 bg-[#0076B6]" />
        </div>

        {/* Trusted Technology Partner Logos (Rain Bird & PEM Fountains Canada) */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-12 sm:gap-20">
          {/* Rain Bird */}
          <div className="flex items-center gap-1.5 select-none opacity-95 transition-opacity hover:opacity-100">
            <span className="font-heading text-2xl font-black italic tracking-tight text-[#0B7A43] sm:text-3xl">
              RAIN
            </span>
            <svg
              viewBox="0 0 28 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-6 w-7 text-[#0B7A43]"
            >
              <path d="M26 4c-4.5 1.2-8.2 3.3-11.2 6.2C11.6 7 7.6 5 2 4.5c3.5 2.4 6.2 5.2 8 8.3-2.5 1.8-5.4 3-8.6 3.5 3.6.7 7 .1 10-1.4 2.2 2.4 3.5 5 4 7.6.9-3.1 2.2-6 4.1-8.5 2.6-3.3 5-5.8 6.5-10.2Z" />
            </svg>
            <span className="font-heading text-2xl font-black italic tracking-tight text-[#0B7A43] sm:text-3xl">
              BIRD
            </span>
          </div>

          {/* PEM Fountains Canada */}
          <div className="flex flex-col items-center leading-none select-none opacity-95 transition-opacity hover:opacity-100">
            <div className="flex items-center gap-2">
              <span className="font-heading text-2xl font-extrabold tracking-widest text-[#0F172A] sm:text-3xl">
                PEM
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-4 w-4 rotate-45 rounded-xs bg-[#0076B6]"
              />
            </div>
            <span className="mt-1.5 text-[11px] font-bold tracking-[0.24em] text-[#0F172A] uppercase">
              Fountains Canada
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
