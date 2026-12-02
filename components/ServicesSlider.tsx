"use client";
import { useEffect, useRef, useState } from "react";
import React from "react";
import Link from "next/link";
import { servicesData } from "@/data/servicesData";

const icons: Record<string, React.ReactNode> = {
  "custom-web-development": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="6" y="10" width="36" height="26" rx="3" />
      <path d="M6 18h36" />
      <circle cx="12" cy="14" r="1.5" fill="currentColor" />
      <circle cx="18" cy="14" r="1.5" fill="currentColor" />
    </svg>
  ),
  "wordpress-elementor-pro": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="24" cy="24" r="16" />
      <path d="M14 18l7 17 5-13 5 13 6-17" />
    </svg>
  ),
  "ai-agents-automation": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="10" y="12" width="28" height="24" rx="6" />
      <circle cx="19" cy="24" r="2.5" fill="currentColor" />
      <circle cx="29" cy="24" r="2.5" fill="currentColor" />
      <path d="M24 6v6M18 36v4M30 36v4" />
    </svg>
  ),
  "shopify-ecommerce": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M8 12h4l3 20h22l3-14H14" />
      <circle cx="18" cy="38" r="2.5" />
      <circle cx="34" cy="38" r="2.5" />
    </svg>
  ),
  "ui-ux-figma-design": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="8" y="8" width="32" height="32" rx="4" />
      <path d="M16 20h16M16 28h10" />
      <circle cx="34" cy="28" r="3" />
    </svg>
  ),
  "technical-seo-speed": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M8 34l10-10 8 6 14-16" />
      <path d="M32 14h8v8" />
    </svg>
  ),
};

export default function OurServicesInteractive() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [line, setLine] = useState({ top: 0, height: 0 });

  useEffect(() => {
    function updateLine() {
      const listEl = listRef.current;
      const itemEl = itemRefs.current[active];
      if (!listEl || !itemEl || window.innerWidth < 768) return;
      const listRect = listEl.getBoundingClientRect();
      const itemRect = itemEl.getBoundingClientRect();
      setLine({ top: itemRect.top - listRect.top, height: itemRect.height });
    }
    updateLine();
    window.addEventListener("resize", updateLine);
    return () => window.removeEventListener("resize", updateLine);
  }, [active]);

  return (
    <section id="services" className="max-w-[1400px] mx-auto py-12 md:py-20">
      {/* Header */}
      <div className="container-1400 flex flex-wrap justify-between items-start gap-10 mb-14">
        <div>
          <div className="inline-flex items-center gap-2 border border-[#03045e] rounded-full px-4 py-1.5 text-[11px] tracking-widest uppercase text-[#03045e] mb-4">
            <span className="w-1.5 h-1.5 bg-[#03045e] rounded-full animate-pulse" />
            Our Services
          </div>
          <h2 className="text-[clamp(28px,4vw,48px)] font-bold leading-tight tracking-tight text-[#03045e] max-w-[420px]">
            We are offering the best solutions
          </h2>
        </div>
        <p className="text-[#023e8a]/60 text-base leading-relaxed max-w-[320px] mt-2">
          We offer a full range of digital services to help your brand stand out, connect, and grow.
        </p>
      </div>

      {/* Grid */}
      <div className="container-1400 grid grid-cols-1 md:grid-cols-[260px_1fr] lg:grid-cols-[290px_1fr_380px] gap-6 items-stretch min-h-[480px]">
        {/* LEFT — service list */}
        <div
          ref={listRef}
          className="relative flex flex-row flex-wrap gap-2 pl-0 md:flex-col md:pl-5 md:gap-2"
        >
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-[3px] rounded bg-[#0096c7]/12" />
          <div
            className="hidden md:block absolute left-0 w-[3px] rounded bg-[#0096c7] transition-[top,height] duration-400 ease-[cubic-bezier(0.25,1,0.5,1)]"
            style={{ top: line.top, height: line.height }}
          />

          {servicesData.map((service, i) => {
            const isActive = i === active;
            return (
              <button
                key={service.slug}
                type="button"
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={[
                  "text-left w-full md:w-auto rounded-2xl px-4 md:px-5 py-3 md:py-3.5 text-sm md:text-[15px] font-medium transition-colors duration-300 cursor-pointer",
                  isActive
                    ? "bg-[#caf0f8] text-[#03045e] font-semibold ring-1 ring-[#0096c7]/25"
                    : "bg-[#f4fbfd] md:bg-transparent text-[#023e8a]/50 hover:text-[#023e8a]",
                ].join(" ")}
              >
                {i + 1}. {service.title}
              </button>
            );
          })}
        </div>

        {/* MIDDLE — content panel */}
        <div className="relative bg-[#03045e] border border-[#0096c7]/20 rounded-[20px] p-8 md:p-9 lg:p-10 min-h-[420px] flex flex-col justify-between overflow-hidden">
          {servicesData.map((service, i) => {
            const isActive = i === active;
            return (
              <div
                key={service.slug}
                className={[
                  "flex flex-col h-full transition-[opacity,transform] duration-350 ease-out",
                  isActive
                    ? "relative opacity-100 translate-y-0 pointer-events-auto"
                    : "absolute inset-8 md:inset-9 lg:inset-10 opacity-0 translate-y-3 pointer-events-none",
                ].join(" ")}
                aria-hidden={!isActive}
              >
                <div className="w-12 h-12 mb-6 text-[#caf0f8]/70">{icons[service.slug]}</div>
                <p className="!text-white/85 text-[16px] leading-relaxed mb-7">
                  {service.shortDesc}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 mb-8">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 text-white/80 text-[13px]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0096c7] shrink-0" />
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 w-fit rounded-full bg-[#0096c7] text-[#03045e] font-semibold text-sm px-5 py-3 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(0,150,199,0.4)]"
                  >
                    → Service Insights
                  </Link>
                  <Link
                    href={`/blog/${service.blog.slug}`}
                    className="text-xs text-[#caf0f8]/80 hover:text-white underline underline-offset-4"
                  >
                    Read Guide
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT — image */}
        <div className="relative rounded-[20px] overflow-hidden bg-[#03045e] min-h-[280px] md:min-h-[360px] lg:min-h-[480px] md:col-span-2 lg:col-span-1 order-last">
          {servicesData.map((service, i) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={service.slug}
              src={service.image.src}
              alt={service.image.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
