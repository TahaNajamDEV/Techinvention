"use client";
import { motion } from "framer-motion";
import { Search, Palette, Code2Icon , ShieldCheck, Rocket, Code2 } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    desc: "We dive deep into your business goals, target audience, and project requirements to map out a clear blueprint for success.",
    icon: <Search className="w-5 h-5" />,
  },
  {
    num: "02",
    title: "UI/UX Design",
    desc: "Our designers craft intuitive, high-fidelity wireframes and beautiful user interfaces tailored precisely to your brand identity.",
    icon: <Palette className="w-5 h-5" />,
  },
  {
    num: "03",
    title: "Development",
    desc: "We build your custom website with Next.js — fast, secure, and scalable. You see real progress every week, not just at the end.",
    icon: <Code2Icon className="w-5 h-5" />,
  },
  {
    num: "04",
    title: "Test & Optimize",
    desc: "Every build is checked for SEO, speed, and security before launch, with live demos so you can review as we go.",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    num: "05",
    title: "Launch & Grow",
    desc: "We launch, monitor, and help you scale as traffic grows — with ongoing support and zero downtime.",
    icon: <Rocket className="w-5 h-5" />,
  },
];

export default function DevelopmentProcess() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="container-1400 mx-auto text-center">
        <div className="inline-flex text-center items-center gap-2 border border-[#03045e] rounded-full px-4 py-1.5 text-[14px] tracking-widest text-[#03045e] mb-4">
            <span className="w-1.5 h-1.5 bg-[#03045e] text-center  rounded-full animate-pulse" />
            Process
          </div>
        <div className="text-center">
          <h2 className="text-[clamp(28px,4vw,40px)] font-bold text-[#03045e] text-center tracking-tight">
            Our Development Process
          </h2>
          <p className="mt-3 text-[#023e8a]/70">
            How we turn your complex ideas into seamless digital realities, step by step.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5  gap-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-[16px] bg-[#caf0f8] p-6 flex flex-col border-2 border-transparent hover:border-[#0096c7]/40 hover:shadow-[0_12px_30px_rgba(0,150,199,0.18)] transition-[border-color,box-shadow] duration-300 cursor-default "
            >
              <div className="w-11 h-11 mx-auto rounded-full bg-[#0096c7] text-white flex items-center justify-center font-bold transition-colors duration-300 group-hover:bg-[#023e8a]">
                {s.num}
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#03045e]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#023e8a]">
                {s.desc}
              </p>
              <div className="mt-4 w-10 h-10 mx-auto rounded-full bg-[#0096c7]/10 text-[#0096c7] flex items-center justify-center font-bold transition-colors duration-300 group-hover:bg-[#023e8a]/10 group-hover:text-[#023e8a]">
                {s.icon}                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}