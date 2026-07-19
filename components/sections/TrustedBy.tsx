"use client";

const companies = [
  "NEXTERA",
  "VANTAGE",
  "QUANTIA",
  "BRIDGEWATER",
  "MERIDIAN",
  "AXIOMA",
  "CIVITAS",
  "NORDTECH",
];

export function TrustedBy() {
  return (
    <section className="relative py-20 border-y border-white/5 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <p className="reveal text-center text-[10px] tracking-[0.25em] uppercase text-[#555] mb-10 font-medium">
          Empresas que confiam no GovTI
        </p>
        <div className="relative">
          <div className="overflow-hidden">
            <div className="marquee-track flex items-center gap-16 w-max">
              {[...companies, ...companies].map((company, i) => (
                <div
                  key={`${company}-${i}`}
                  className="text-2xl md:text-3xl font-light tracking-[0.15em] text-[#444] hover:text-[#FFC000] transition-colors duration-300 cursor-default whitespace-nowrap"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
          {/* Fade edges */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
