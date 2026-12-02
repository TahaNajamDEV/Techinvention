"use client";
import { useState } from "react";

export default function CtaSection() {
  return (
    <section className="relative bg-[#03045e] py-12 md:py-20 overflow-hidden">
      {/* Background Gradient & Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#03045e] via-[#023e8a] to-[#03045e]" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#ade8f4]/10 rounded-full blur" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#ade8f4]/10 rounded-full blur" />

      <div className="container-1400 relative mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT - FORM */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded- p-8 md:p-10">
          <h2 className="text- font-bold text-white leading-[0.9] mb-4">
            Let's Build Something <span className="text-[#ade8f4]">Amazing</span>
          </h2>
          <p className="!text-[#00b4d8] mb-8">Tell us about your project and we'll get back in 2 hours.</p>

          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded px-6 py-4 text-white placeholder:text-white/40 focus:border-[#ade8f4] focus:outline-none transition" />
              <input placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded px-6 py-4 text-white placeholder:text-white/40 focus:border-[#ade8f4] focus:outline-none transition" />
            </div>
            <select className=" w-full !bg-[#023e8a] border border-white/10 rounded px-6 py-4 !text-white/60 focus:border-[#ade8f4] focus:outline-none">
              <option>Project Type</option>
              <option>Web Development</option>
              <option>UI/UX Design</option>
              <option>Branding</option>
            </select>
            <textarea rows={4} placeholder="Tell us about your project..." className="w-full bg-white/5 border border-white/10 rounded px-6 py-4 text-white placeholder:text-white/40 focus:border-[#ade8f4] focus:outline-none transition resize-none" />

            <button className="w-full bg-[#ade8f4] text-[#03045e] font-bold py-4 rounded-full hover:bg-white transition uppercase tracking-widest">
              Send Message →
            </button>
          </form>
        </div>

        {/* RIGHT - IMAGE */}
        <div className="relative">
          <div className="rounded- overflow-hidden border border-white/10">
            <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800" alt="Team" className="w-full h- object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#03045e]/80 to-transparent" />
          </div>

          {/* Floating Cards */}
          <div className="absolute top-8 right-8 bg-white rounded-2xl p-4 shadow-xl">
            <p className="text-[14px] tracking-widest">PROJECTS</p>
            <p className="text-[14px] font-bold">300+</p>
          </div>
          <div className="absolute bottom-8 left-8 bg-[#ade8f4] rounded-2xl p-4">
            <p className="text-[14px] tracking-widest text-[#03045e]">RESPONSE TIME</p>
            <p className="text-[14px] font-bold text-[#03045e]">~1 Hours</p>
          </div>
        </div>

      </div>
    </section>
  );
}