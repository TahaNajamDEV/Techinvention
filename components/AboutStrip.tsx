"use client";
import { motion } from "framer-motion";

type AboutProps = {
  imageSrc?: string;
  imageAlt?: string;
};

export default function AboutTechInvention({
  imageSrc = "aboutus/teamwork.jpg",
  imageAlt = "Team working on a client project",
}: AboutProps) {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="container-1400 mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 border border-[#0096c7]/30 rounded-full px-4 py-1.5 text-xs tracking-widest uppercase text-[#023e8a] hover:border-[#0096c7] hover:bg-[#0096c7]/5 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0096c7]" />
            About TechInvention
          </span>

          <h2 className="mt-5 text-[clamp(28px,4vw,40px)] font-bold leading-tight">
            <span className="text-[#03045e]">We are not just developers.</span>
            <br />
            <span className="text-[#0096c7]">We are your frontend partners.</span>
          </h2>

          <p className="mt-5 text-[#023e8a]/80 leading-relaxed max-w-md">
            3+ years working with global clients to turn Figma into production-ready
            Next.js. Our focus isn't design alone — it's performance, SEO, and
            conversion, together.
          </p>

          <div className="mt-8 flex gap-10">
            {[
              { value: "50+", label: "Projects done" },
              { value: "4.9/5", label: "Avg rating" },
              { value: "12+", label: "Countries" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="group cursor-default"
              >
                <p className="text-2xl font-bold text-[#03045e] transition-colors group-hover:text-[#0096c7]">
                  {stat.value}
                </p>
                <p className="text-xs uppercase tracking-wide text-[#023e8a]/70">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="relative rounded-[16px] overflow-hidden bg-[#caf0f8] aspect-[4/3] group"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </motion.div>
      </div>
    </section>
  );
}