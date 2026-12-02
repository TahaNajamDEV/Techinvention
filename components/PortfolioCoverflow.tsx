"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Atlas & Co. Law",
    sub: "Corporate law firm — minimal & authoritative",
    img: "/portfolio/1.png",
    tags: ["LAW FIRM", "EDITORIAL", "WEB DESIGN"],
    live: true,
  },
  {
    title: "NoBrainer Forms",
    sub: "At No Brainer Forms, we handle the complex paperwork",
    img: "/portfolio/2.png",
    tags: ["LEGAL TECH", "SAAS", "WEB DESIGN"],
    live: false,
  },
  {
    title: "Coral Oral",
    sub: "Natural oral care — playful & tactile",
    img: "/portfolio/3.jpg",
    tags: ["E-COMMERCE", "DTC", "Shopify DESIGN"],
    live: true,
  },
  {
    title: "superiordrivers",
    sub: "Offering CDL Class A, B or B-Bus Licensing Course",
    img: "/portfolio/4.png",
    tags: ["LUXURY", "E-COMMERCE"],
    live: false,
  },
  {
    title: "Car detailing service",
    sub: "Mobile Detail specializes in a range of detailing services",
    img: "/portfolio/5.png",
    tags: ["SUSTAINABILITY", "BRANDING"],
    live: true,
  },
];

export default function PortfolioCoverflow() {
  const [active, setActive] = useState(0);
  const total = projects.length;

  const go = (dir: 1 | -1) => {
    setActive((prev) => (prev + dir + total) % total);
  };

  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      {/* soft ambient glow behind the stack */}
      <div className="pointer-events-none absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-[#03045e]/10 via-indigo-200/20 to-transparent blur-3xl" />

      {/* single shared container — heading, cards, controls, progress bar all align to this */}
      <div className="relative max-w-[1400px] mx-auto px-4">
        {/* heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 border border-[#03045e] rounded-full px-4 py-1.5 text-[11px] tracking-widest text-[#03045e] mb-4">
            <span className="w-1.5 h-1.5 bg-[#03045e] rounded-full animate-pulse" />
            Web design
          </div>
          <h2 className="text-[clamp(28px,4vw,48px)] font-bold leading-[0.95] text-[#03045e]">
            Discover the details behind
            <br />
            the world's best websites.
          </h2>
        </div>

        {/* card stack — cropped at the section edge, like the reference */}
        <div className="relative h-[460px]">
          {projects.map((p, i) => {
            const offset = i - active;
            const wrapped =
              offset > total / 2
                ? offset - total
                : offset < -total / 2
                ? offset + total
                : offset;
            const isActive = wrapped === 0;
            if (wrapped < 0 || wrapped > 2) return null; // only active + next two

            return (
              <motion.div
                key={p.title}
                onClick={() => !isActive && setActive(i)}
                initial={false}
                animate={{
                  x: wrapped * 210,
                  scale: 1 - wrapped * 0.06,
                  opacity: isActive ? 1 : 0.55 - wrapped * 0.1,
                  filter: isActive ? "blur(0px)" : `blur(${2 + wrapped * 2}px)`,
                  zIndex: 30 - wrapped,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="absolute left-0 top-0 w-[full] max-w-[100vw] h-[420px] rounded-[28px] overflow-hidden border border-black/10 bg-neutral-100"
                style={{
                  cursor: isActive ? "default" : "pointer",
                  boxShadow: isActive
                    ? "0 30px 70px rgba(3,4,94,0.25)"
                    : "0 14px 34px rgba(0,0,0,0.12)",
                }}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover"
                  draggable={false}
                />

                {isActive && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                    <div className="absolute top-5 left-5 flex items-center gap-2">
                      {p.live && (
                        <span className="flex items-center gap-1.5 bg-white text-[#03045e] text-[11px] font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Live
                        </span>
                      )}
                      <span className="bg-black/40 backdrop-blur-sm text-white text-[11px] font-medium px-3 py-1.5 rounded-full whitespace-nowrap">
                        {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between gap-4">
                      <div>
                        <h3 className="text-white text-2xl font-bold">{p.title}</h3>
                        <p className="!text-[#00b4d8] text-sm mt-1 max-w-[220px] leading-snug">
                          {p.sub}
                        </p>
                      </div>
                      <div className="flex flex-wrap justify-end gap-2 max-w-[220px]">
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-medium tracking-wide text-white/90 border border-white/25 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full whitespace-nowrap"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* controls row — same left edge as the card above, never wraps */}
        <div className="mt-6 flex flex-nowrap items-center justify-between w-full max-w-[520px] gap-4">
          <div className="flex items-center shrink-0">
            <button
              onClick={() => go(-1)}
              aria-label="Previous"
              className="w-11 h-11 shrink-0 rounded-full border border-black/15 bg-white flex items-center justify-center hover:bg-black/5 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="#03045e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next"
              className="w-11 h-11 shrink-0 rounded-full border border-black/15 bg-white flex items-center justify-center hover:bg-black/5 transition-colors md:ml-2 shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="#03045e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 shrink-0 ${
                  i === active ? "w-8 bg-[#03045e]/70" : "w-2 bg-black/15"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3 text-[11px] tracking-wide text-black/50 shrink-0 whitespace-nowrap">
            <span>
              {String(active + 1).padStart(2, "0")} — {String(total).padStart(2, "0")}
            </span>
            <span className="w-8 h-px bg-black/20" />
            <span className="uppercase">Drag</span>
          </div>
        </div>
      </div>

      {/* thin progress bar — full width of the same container */}
      <div className="max-w-[1120px] mx-auto px-6 md:px-16 mt-8">
        <div className="h-[3px] w-full bg-black/10 relative overflow-hidden">
          <motion.div
            className="absolute left-0 top-0 h-full bg-[#03045e]"
            animate={{ width: `${((active + 1) / total) * 100}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          />
        </div>
      </div>
    </section>
  );
}