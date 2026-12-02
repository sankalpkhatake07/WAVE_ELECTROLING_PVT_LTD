"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Cpu } from "lucide-react";

const SLIDES = [
  {
    code: "SYS-01 // MACHINE VISION",
    subtitle: "WELCOME TO WAVE ELECTROLING",
    title: "Industrial Machine Vision & Automated Inspection",
    description:
      "High-precision camera inspection, OCR character verification, and real-time OK/NG quality sorting engineered for zero-defect manufacturing.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    primaryHref: "/products",
    primaryLabel: "Explore Products",
    secondaryHref: "/contact",
    secondaryLabel: "Contact Us",
  },
  {
    code: "SYS-02 // ROBOTICS & AI",
    subtitle: "ROBOTICS & AUTOMATION",
    title: "Vision-Guided Robotics & Custom Engineering",
    description:
      "Multi-axis robotic arms, pick-and-place automation, custom PCB hardware, and embedded control systems tailored for industrial workflows.",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1600&auto=format&fit=crop",
    primaryHref: "/services",
    primaryLabel: "Explore Services",
    secondaryHref: "/projects",
    secondaryLabel: "View Projects",
  },
  {
    code: "SYS-03 // AGRI-AUTOMATION",
    subtitle: "AGRICULTURAL TECHNOLOGY",
    title: "Sugarcane Bud Cutting & Drip Inspection Systems",
    description:
      "Practical automation for commercial nurseries and drip irrigation pipe extrusion lines, built for durability and field reliability.",
    image:
      "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=1600&auto=format&fit=crop",
    primaryHref: "/products/sugarcane-bud-detection-cutting-machine",
    primaryLabel: "Agri Solutions",
    secondaryHref: "/contact",
    secondaryLabel: "Request Demo",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  return (
    <section className="relative h-[560px] sm:h-[620px] lg:h-[660px] w-full overflow-hidden bg-[#081529] text-white">
      <Image
        key={slide.image}
        src={slide.image}
        alt={slide.title}
        fill
        priority
        className="object-cover object-center transition-opacity duration-700"
      />
      <div className="absolute inset-0 bg-[#081529]/75" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#081529] via-[#0A2D66]/70 to-transparent" />
      <div className="absolute inset-0 circuit-bg" />

      <div className="hidden lg:block absolute top-6 right-8 z-20 px-4 py-1.5 bg-[#081529]/75 backdrop-blur-md border border-[#00D4FF]/40 text-[11px] font-mono text-[#00D4FF] rounded-full">
        <span className="inline-block w-2 h-2 rounded-full bg-[#22C55E] animate-pulse mr-2" />
        {slide.code}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center pb-12">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center space-x-2 bg-[#0A2D66]/80 backdrop-blur-md border border-[#00D4FF]/40 px-4 py-1.5 text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#00D4FF] rounded-full shadow-[0_0_20px_rgba(0,102,255,0.25)]">
            <Cpu className="w-3.5 h-3.5" />
            <span>{slide.subtitle}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
            {slide.title}
          </h1>

          <div className="w-56 h-[2px] bg-gradient-to-r from-[#00D4FF] via-[#0066FF] to-transparent" />

          <p className="text-sm sm:text-base lg:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {slide.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href={slide.primaryHref}
              className="inline-flex items-center px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] hover:from-[#0052CC] hover:to-[#0077CC] rounded-full transition-all shadow-[0_0_25px_rgba(0,102,255,0.5)] group"
            >
              <span>{slide.primaryLabel}</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={slide.secondaryHref}
              className="inline-flex items-center px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-white/5 hover:bg-white hover:text-[#081529] backdrop-blur-md border border-[#00D4FF]/50 rounded-full transition-all"
            >
              <span>{slide.secondaryLabel}</span>
            </Link>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center bg-[#081529]/70 hover:bg-[#0066FF] border border-[#00D4FF]/30 text-white rounded-full backdrop-blur-sm transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center bg-[#081529]/70 hover:bg-[#0066FF] border border-[#00D4FF]/30 text-white rounded-full backdrop-blur-sm transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-16 lg:bottom-20 right-8 z-20 flex items-center space-x-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 transition-all rounded-full ${
              current === idx
                ? "w-9 bg-[#00D4FF] shadow-[0_0_10px_#00D4FF]"
                : "w-2.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
