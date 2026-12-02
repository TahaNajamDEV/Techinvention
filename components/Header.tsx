"use client";
import { useState } from "react";
import Link from "next/link";
import Button from "./ui/Button";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#90e0ef]/100 backdrop-blur-md border-b border-white/10">
        <div className="container-1400 flex justify-between items-center h-auto py-4">
          <Link href="/" className="font-bold tracking-widest"><img src="techinvention-logo.png" className="w-52 h-auto" alt="TechInvention Logo" /></Link>

          <nav className="hidden md:flex gap-8 text-sm text-[#03045e]/70 font-medium">
            <Link href="#" className="hover:text-[#03045e]">Services</Link>
            <Link href="#" className="hover:text-[#03045e]">Works</Link>
            <Link href="#" className="hover:text-[#03045e]">About</Link>
            <Link href="#" className="hover:text-[#03045e]">Blogs</Link>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button href="/contact" variant="primary">Contact Us</Button>
            </div>
            <button onClick={()=>setOpen(true)} className="md:hidden flex flex-col gap-1.5 w-8">
              <span className="h-0.5 bg-white w-full"></span>
              <span className="h-0.5 bg-white w-full"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Off Canvas */}
      {open && (
        <div className="fixed inset-0 z-[100] bg-black/60" onClick={()=>setOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-[85%] max-w- bg-[#101126] p-8" onClick={e=>e.stopPropagation()}>
            <button onClick={()=>setOpen(false)} className="mb-8 text-white/70">✕ Close</button>
            <div className="flex flex-col gap-6">
              <Link href="#">Services</Link>
              <Link href="#">Works</Link>
              <Link href="#">About</Link>
              <Link href="#">Blogs</Link>
              <div className="mt-6 flex flex-col gap-3">
                <Button href="/contact" variant="primary">Get Started</Button>
                <Button href="/work" variant="secondary">View Work</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}