"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    subtitle: "WELCOME TO WAVE ELECTROLING",
    title: "Industrial Machine Vision & Automated Inspection",
    description:
      "High-precision camera inspection, OCR character verification, and real-time OK/NG quality sorting engineered for zero-defect manufacturing.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    primaryHref: "/products",
    primaryLabel: "Our Products",
    secondaryHref: "/contact",
    secondaryLabel: "Contact Us",
  },
  {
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
    <section className="relative h-[540px] sm:h-[600px] lg:h-[640px] w-full overflow-hidden bg-[#191E34] text-white">
      {/* Background Image */}
      <Image
        key={slide.image}
        src={slide.image}
        alt={slide.title}
        fill
        priority
        className="object-cover object-center transition-opacity duration-700"
      />
      {/* Dark corporate overlay */}
      <div className="absolute inset-0 bg-[#191E34]/75" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#191E34]/95 via-[#183883]/55 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center pb-12">
        <div className="max-w-3xl space-y-5">
          <div className="inline-block bg-[#183883] px-3.5 py-1 text-xs font-bold tracking-[0.18em] uppercase text-white">
            {slide.subtitle}
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
            {slide.title}
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {slide.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href={slide.primaryHref}
              className="inline-flex items-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#183883] hover:bg-[#122b66] rounded-sm transition-colors shadow-lg"
            >
              <span>{slide.primaryLabel}</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link
              href={slide.secondaryHref}
              className="inline-flex items-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-transparent hover:bg-white hover:text-[#183883] border-2 border-white rounded-sm transition-colors"
            >
              <span>{slide.secondaryLabel}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Left / Right Slider Controls */}
      <button
        type="button"
        onClick={() => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center bg-black/40 hover:bg-[#183883] text-white rounded-sm transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center bg-black/40 hover:bg-[#183883] text-white rounded-sm transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Slide Dots */}
      <div className="absolute bottom-16 lg:bottom-20 right-8 z-20 flex items-center space-x-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 transition-all rounded-sm ${
              current === idx ? "w-8 bg-white" : "w-2.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
