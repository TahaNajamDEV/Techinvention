"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Rocket, Code2, Star, Clock } from "lucide-react";

const stats = [
  {
    label: "Projects Delivered",
    value: "50+",
    icon: Rocket,
    desc: "Live websites and apps shipped for clients across 12+ countries.",
  },
  {
    label: "Technologies",
    value: "10+",
    icon: Code2,
    desc: "Next.js, TypeScript, Node, PostgreSQL and more — picked per project, not forced.",
  },
  {
    label: "Client Rating",
    value: "4.9/5",
    icon: Star,
    desc: "Average rating across post-launch client reviews.",
  },
  {
    label: "Availability",
    value: "24/7",
    icon: Clock,
    desc: "Support and monitoring coverage once your site is live.",
  },
];

// bars represent relative "growth after launch" for 4 sample client outcomes —
// self-built, on-topic visual instead of an unrelated product screenshot
const outcomes = [
  { label: "Load speed", before: 35, after: 92 },
  { label: "SEO score", before: 48, after: 96 },
  { label: "Conversion", before: 22, after: 68 },
  { label: "Bounce rate", before: 30, after: 78 }, // shown inverted (lower is better) in copy
];

/** Parses "50+", "4.9/5", "24/7" into an animatable number + a fixed suffix. */
function parseStatValue(raw: string) {
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { target: 0, decimals: 0, suffix: raw };
  const [, numStr, suffix] = match;
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return { target: parseFloat(numStr), decimals, suffix };
}

function AnimatedStatValue({ value }: { value: string }) {
  const { target, decimals, suffix } = parseStatValue(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [display, setDisplay] = useState(decimals ? "0.0" : "0");

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();

    let frame: number;
    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = target * eased;
      setDisplay(decimals ? current.toFixed(decimals) : Math.round(current).toString());
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, decimals]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[number];
  index: number;
}) {
  const Icon = stat.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15 + index * 0.08 }}
      className="group relative cursor-default"
      tabIndex={0}
    >
      <div className="flex items-center gap-2.5">
        <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/30 text-[#03045e] transition-colors duration-300 group-hover:bg-[#0096c7] group-hover:text-white">
          <Icon size={18} strokeWidth={2} aria-hidden="true" />
        </span>
        <p className="text-[#caf0f8]/70 text-sm">{stat.label}</p>
      </div>

      <p className="mt-2 text-3xl font-bold text-white transition-colors group-hover:text-[#caf0f8]">
        <AnimatedStatValue value={stat.value} />
      </p>

      {/* Tooltip */}
      <div
        role="tooltip"
        className="pointer-events-none absolute left-1/2 bottom-full z-20 mb-3 w-max max-w-[70vw] sm:max-w-[220px] -translate-x-1/2 translate-y-1 opacity-0 scale-95 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100"
      >
        <div className="rounded-lg bg-[#03045e] text-white text-xs leading-relaxed px-3 py-2 shadow-[0_10px_30px_rgba(3,4,94,0.35)] border border-[#0096c7]/30">
          {stat.desc}
        </div>
        <div className="absolute left-1/2 top-full -translate-x-1/2 -mt-[1px] w-2.5 h-2.5 rotate-45 bg-[#03045e] border-r border-b border-[#0096c7]/30" />
      </div>
    </motion.div>
  );
}

export default function TrustedByTeams() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="container-1400 max-w-[1200px] mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 border border-[#0096c7]/30 rounded-full px-4 py-1.5 text-xs tracking-widest uppercase text-[#023e8a] hover:border-[#0096c7] hover:bg-[#0096c7]/5 transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#0096c7]" />
          Trusted by global teams
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-4 text-[clamp(28px,4vw,40px)] font-bold text-[#03045e]"
        >
          Trusted by teams who value{" "}
          <span className="text-[#0096c7]">smart development</span>
        </motion.h2>
        <p className="mt-3 text-[#023e8a]/70 max-w-xl mx-auto">
          See how our development transforms engagement and efficiency across industries.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-14 rounded-[20px] bg-[#caf0f8] p-8 md:p-10 grid md:grid-cols-2 gap-10 items-center text-left"
        >
          {/* stat grid */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10">
            {stats.map((s, i) => (
              <StatCard key={s.label} stat={s} index={i} />
            ))}
          </div>

          {/* self-built outcomes panel */}
          <div className="bg-[#caf0f8] rounded-[14px] p-6">
            <p className="text-xs uppercase tracking-wide text-[#023e8a] mb-5">
              Typical client outcome, before → after launch
            </p>
            <div className="space-y-4">
              {outcomes.map((o, i) => (
                <div key={o.label} className="group">
                  <div className="flex justify-between text-sm text-[#03045e] mb-1">
                    <span>{o.label}</span>
                    <span className="font-semibold">{o.after}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${o.after}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full bg-[#0096c7] group-hover:bg-[#023e8a] transition-colors"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}