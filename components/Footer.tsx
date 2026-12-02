"use client";
import Link from "next/link";

function PlayIcon() {
  return (
    <div className="w-10 h-10 shrink-0 bg-[#0077b6] rounded-md flex items-center justify-center [clip-path:polygon(15%_0,100%_50%,15%_100%)]">
      <div className="w-0 h-0 border-l-[10px] border-l-[#03045e] border-y-[6px] border-y-transparent ml-1" />
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-[#03045e] text-white overflow-hidden py-12 md:py-20">
      {/* Right side huge triangle outline - image jaisa */}
      <div className="absolute right-[-10%] top-0 bottom-0 w-[55%] pointer-events-none hidden lg:block">
        <svg viewBox="0 0 200 200" className="w-full h-full opacity-[0.07]">
          {/* outer chip body */}
          <rect x="40" y="40" width="120" height="120" rx="18" fill="none" stroke="#90e0ef" strokeWidth="1.5" />

          {/* pins - top & bottom */}
          {[64, 88, 112, 136].map((x) => (
            <g key={`v-${x}`}>
              <line x1={x} y1="22" x2={x} y2="40" stroke="#90e0ef" strokeWidth="1.5" />
              <line x1={x} y1="160" x2={x} y2="178" stroke="#90e0ef" strokeWidth="1.5" />
            </g>
          ))}

          {/* pins - left & right */}
          {[64, 88, 112, 136].map((y) => (
            <g key={`h-${y}`}>
              <line x1="22" y1={y} x2="40" y2={y} stroke="#90e0ef" strokeWidth="1.5" />
              <line x1="160" y1={y} x2="178" y2={y} stroke="#90e0ef" strokeWidth="1.5" />
            </g>
          ))}

          {/* processor core */}
          <rect x="76" y="76" width="48" height="48" rx="8" fill="none" stroke="#90e0ef" strokeWidth="1.5" />
          <line x1="76" y1="76" x2="124" y2="124" stroke="#90e0ef" strokeWidth="1" />

          {/* corner indicator */}
          <circle cx="152" cy="48" r="6" fill="none" stroke="#90e0ef" strokeWidth="1.5" />
        </svg>
        <div className="absolute inset-0 bg-[#023e8a]/20 blur-3xl" />
      </div>

      <div className="container-1400 relative z-10 mx-auto ">
        <h2 className="text-[clamp(24px,3vw,36px)] font-semibold tracking-tight">
          Don't let your idea <span className="text-[#90e0ef]">stay a dream.</span>
        </h2>

        {/* Row 1 */}
        <div className="mt-12 flex items-center gap-5">
          <PlayIcon />
          <div className="flex flex-wrap gap-3 items-center text-lg font-medium">
            <Link href="/contact" className="group relative pb-1">
              Contact Us
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/70 group-hover:bg-[#90e0ef] transition-colors" />
            </Link>
            <span className="text-white/30 text-lg font-normal">or</span>
            <Link href="/schedule" className="group relative pb-1">
              Schedule a call
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/70 group-hover:bg-[#90e0ef] transition-colors" />
            </Link>
          </div>
          
        </div>

        <div className="my-10 h-px bg-white/[0.08]" />

        {/* Row 2 - Business */}
        <div className="flex items-center gap-5">
          <PlayIcon />
          <div className="flex flex-col md:flex-row gap-10">
            <div>
              <p className="text-white/40 text-xs uppercase tracking-wide mb-2">Business</p>
              <a
                href="mailto:info@techinvention.com"
                className="text-lg md:text-xl font-medium hover:text-[#90e0ef] transition-colors"
              >
                info@techinvention.com
              </a>
            </div>
            <div>
              <p className="text-white/40 text-xs uppercase tracking-wide mb-2">Phone</p>
              <a
                href="tel:+13214476655"
                className="text-lg md:text-xl font-medium hover:text-[#90e0ef] transition-colors"
              >
                +1(321)447-6655,+16469188340
              
              </a>
              
            </div>
          </div>
        </div>

        <div className="my-10 h-px bg-white/[0.08]" />

        {/* Row 3 - Social */}
        <div className="flex items-center gap-5">
          <PlayIcon />
          <div>
            <p className="text-white/40 text-xs uppercase tracking-wide mb-3">Social</p>
            <div className="flex gap-6 text-base font-medium">
              <Link href="#" className="hover:text-[#90e0ef] transition-colors">Instagram</Link>
              <Link href="#" className="hover:text-[#90e0ef] transition-colors">Dribbble</Link>
              <Link href="#" className="hover:text-[#90e0ef] transition-colors">LinkedIn</Link>
              
            </div>
            
          </div>
        </div>

        <div className="my-10 h-px bg-white/[0.08]" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between gap-4 text-sm text-white/60">
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white">Our Work</Link>
            <Link href="#" className="hover:text-white">About Us</Link>
            <Link href="#" className="hover:text-white">Contact Us</Link>
          </div>
          <div className="flex gap-6 text-base font-medium ">
              
              <a
                href="https://maps.app.goo.gl/XKyVzVdkztXKmiY49"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg md:text-xl font-medium hover:text-[#90e0ef] transition-colors"
              >
                7901 4th St N, St. Petersburg, FL 33702, USA
              
              </a>
            </div>
          <p className="!text-white/60">© Copyright 2026 TechInvention partner with <a href="https://techiminatillc.com/" className="hover:text-white" target="_blank" rel="noopener noreferrer">Techiminati</a></p>
        </div>
      </div>
    </footer>
  );
}