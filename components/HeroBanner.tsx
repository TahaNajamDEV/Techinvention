import Image from "next/image";
import Button from "@/components/ui/Button";
import BackgroundGrid from "@/components/ui/BackgroundGrid";

export default function HeroBanner() {
  return (
    <section className="relative  py-12 md:py-20 ">
      <BackgroundGrid />
      <div className="container-1400 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
        {/* LEFT CONTENT */}
      <div>

        <div className="inline-flex text-[14px] items-center gap-2 border border-[#023E8A] rounded-full px-3 py-1 text-tracking-widest text-[#023E8A] mb-6 uppercase">
          <span className="w-1.5 h-1.5 bg-[#03045e] text-center  rounded-full animate-pulse" />
          Frontend Agency
        </div>

        <h1 className="mt-6 font-bold leading-[0.95] text-[clamp(36px,5vw,72px)] text-[#03045E]">
          We Build High-Performance <br />
          Frontend Experiences.
        </h1>

        <p className="mt-6 leading-relaxed text-[#023E8A]">
          Figma to HTML, PSD to Next.js — Fast, SEO-friendly, and modern
          websites for global clients.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/contact" variant="primary">
            Start Project
          </Button>

          <Button href="/works" variant="secondary">
            View Works
          </Button>
        </div>

      </div>

      {/* RIGHT VISUAL */}
      <div className="relative aspect-[1.1/1] lg:aspect-[1/0.9] p-2">

        <div
          className="
            absolute
            inset-10
            rounded-full
            bg-[#ADE8F4]/40
            blur-[100px]
            pointer-events-none
          "
          aria-hidden="true"
        />

        <div className="relative w-full h-full">

          <Image
            src="/heroBanner/laptop.png"
            alt="TechInvention Global Website Development and SEO Agency - Laptop mockup"
            fill
            priority
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          {/* Website Development */}
          <div className="absolute -top-0 md:top-6 left-2 md:left-0">
            <Image
              src="/heroBanner/webDev.png"
              alt="Website Development Service"
              width={100}
              height={80}
              className="w-full h-auto"
            />
          </div>

          {/* AI Search */}
          <div className="absolute -top-2 md:top-6 right-2 md:right-10">
            <Image
              src="/heroBanner/aiSearch.png"
              alt="AI Search Optimization Service"
              width={100}
              height={80}
              className="w-full h-auto"
            />
          </div>

          {/* SEO */}
          <div className="absolute -bottom-2 md:bottom-20 left-2 md:left-2">
            <Image
              src="/heroBanner/seo.png"
              alt="SEO and GEO Optimization Service"
              width={100}
              height={80}
              className="w-full h-auto"
            />
          </div>

          {/* E-Commerce */}
          <div className="absolute -bottom-2 md:bottom-30 right-2 md:right-2">
            <Image
              src="/heroBanner/ecommerce.png"
              alt="E-Commerce Solutions Service"
              width={100}
              height={80}
              className="w-full h-auto"
            />
          </div>

        </div>
      </div>
      </div>
      
    </section>
  );
}