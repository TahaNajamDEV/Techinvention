"use client";

import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import BackgroundGrid from "@/components/ui/BackgroundGrid";

const portfolioSlides = [
  {
    src: "/portfolio/1.png",
    title: "Atlas & Co. Law",
    liveUrl: "https://atlaslaw.com", // Apni asli website ka link yahan daalein
  },
  {
    src: "/portfolio/2.png",
    title: "NoBrainer Forms",
    liveUrl: "https://nobrainerforms.io", // Apni asli website ka link yahan daalein
  },
  {
    src: "/portfolio/3.jpg",
    title: "Coral Oral Care",
    liveUrl: "https://coraloral.store", // Apni asli website ka link yahan daalein
  },
  {
    src: "/portfolio/4.png",
    title: "Enterprise AI Portal",
    liveUrl: "https://techinvention.net", // Apni asli website ka link yahan daalein
  },
  {
    src: "/portfolio/5.png",
    title: "Growth & SEO Platform",
    liveUrl: "https://techinvention.net", // Apni asli website ka link yahan daalein
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % portfolioSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? portfolioSlides.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % portfolioSlides.length);

  return (
    <section className="relative py-12 md:py-20">
      <BackgroundGrid />
      <div className="container-1400 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
        {/* LEFT CONTENT */}
        <div>
          <div className="inline-flex text-[14px] items-center gap-2 border border-[#023E8A] rounded-full px-3 py-1 tracking-widest text-[#023E8A] mb-6 uppercase">
            <span className="w-1.5 h-1.5 bg-[#03045e] rounded-full animate-pulse" />
            Web, AI &amp; SEO Agency
          </div>

          <h1 className="mt-4 font-bold leading-[1.02] text-[clamp(36px,4.8vw,68px)] text-[#03045E]">
            We Build High-Speed <br />
            Websites &amp; AI Solutions.
          </h1>

          <p className="mt-6 leading-relaxed text-[#023E8A] max-w-xl">
            Custom Web Development, WordPress &amp; Elementor Pro, Shopify
            Stores, AI Agents, UI/UX Design, and Technical SEO engineered to
            rank and convert.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#contact" variant="primary">
              Start Project
            </Button>

            <Button href="#works" variant="secondary">
              View Works
            </Button>
          </div>
        </div>

        {/* RIGHT VISUAL: CLEAN CLICKABLE PORTFOLIO SLIDER */}
        <div className="relative w-full">
          <div
            className="absolute inset-8 rounded-full bg-[#ADE8F4]/50 blur-[90px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative rounded-2xl overflow-hidden bg-[#03045E] border border-[#023E8A]/30 shadow-2xl">
            {/* Top Browser Bar with Direct Link */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#020826] border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>

              <a
                href={portfolioSlides[current].liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-0.5 rounded bg-white/5 hover:bg-white/15 text-[11px] text-sky-200 font-mono transition"
              >
                {portfolioSlides[current].liveUrl.replace("https://", "")} ↗
              </a>

              <span className="text-[11px] font-semibold text-sky-300">
                0{current + 1} / 0{portfolioSlides.length}
              </span>
            </div>

            {/* Uncropped, Text-Free Clickable Image */}
            <a
              href={portfolioSlides[current].liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Visit ${portfolioSlides[current].title}`}
              className="block w-full bg-slate-950 group"
            >
              <img
                src={portfolioSlides[current].src}
                alt={portfolioSlides[current].title}
                className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </a>
          </div>

          {/* Controls & Dots Below the Frame */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous project"
              className="w-8 h-8 rounded-full bg-[#03045E] hover:bg-[#023E8A] text-white flex items-center justify-center text-sm transition cursor-pointer"
            >
              ‹
            </button>

            <div className="flex items-center gap-2">
              {portfolioSlides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    current === idx ? "w-7 bg-[#03045E]" : "w-2 bg-[#023E8A]/35"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next project"
              className="w-8 h-8 rounded-full bg-[#03045E] hover:bg-[#023E8A] text-white flex items-center justify-center text-sm transition cursor-pointer"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
