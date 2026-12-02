"use client";

import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import BackgroundGrid from "@/components/ui/BackgroundGrid";

const portfolioSlides = [
  {
    src: "/portfolio/1.png",
    title: "Atlas & Co. Law",
    category: "Custom Web Development",
    url: "atlaslaw.com",
  },
  {
    src: "/portfolio/2.png",
    title: "NoBrainer Forms",
    category: "UI/UX & SaaS Web App",
    url: "nobrainerforms.io",
  },
  {
    src: "/portfolio/3.jpg",
    title: "Coral Oral Care",
    category: "Shopify & E-Commerce",
    url: "coraloral.store",
  },
  {
    src: "/portfolio/4.png",
    title: "Enterprise AI Portal",
    category: "AI Agents & Automation",
    url: "ai-workflow.tech",
  },
  {
    src: "/portfolio/5.png",
    title: "Growth & SEO Platform",
    category: "WordPress & Technical SEO",
    url: "rankboost.net",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % portfolioSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? portfolioSlides.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % portfolioSlides.length);

  return (
    <section className="relative py-12 md:py-20">
      <BackgroundGrid />
      <div className="container-1400 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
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

        {/* RIGHT VISUAL: PORTFOLIO SLIDER */}
        <div className="relative w-full p-2">
          <div
            className="absolute inset-8 rounded-full bg-[#ADE8F4]/50 blur-[90px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative rounded-2xl overflow-hidden bg-[#03045E] border border-[#023E8A]/30 shadow-2xl">
            {/* Browser Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#020826] border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="px-3 py-0.5 rounded bg-white/5 text-[11px] text-sky-200/80 font-mono">
                https://{portfolioSlides[current].url}
              </div>
              <span className="text-[11px] font-semibold text-sky-300">
                0{current + 1} / 0{portfolioSlides.length}
              </span>
            </div>

            {/* Active Portfolio Image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
              <img
                src={portfolioSlides[current].src}
                alt={`${portfolioSlides[current].title} - ${portfolioSlides[current].category}`}
                className="w-full h-full object-cover object-top transition-all duration-500"
              />

              {/* Bottom Caption & Controls */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#03045E] via-[#03045E]/80 to-transparent p-5 flex items-end justify-between">
                <div>
                  <span className="inline-block px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-sky-400/20 text-sky-200 border border-sky-300/30 mb-1">
                    {portfolioSlides[current].category}
                  </span>
                  <h2 className="text-white font-bold text-lg">
                    {portfolioSlides[current].title}
                  </h2>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous project"
                    className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next project"
                    className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition cursor-pointer"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Slide Dots */}
          <div className="flex justify-center gap-2 mt-4">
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
        </div>
      </div>
    </section>
  );
}
