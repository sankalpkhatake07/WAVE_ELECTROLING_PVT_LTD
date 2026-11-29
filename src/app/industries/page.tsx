import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";
import { INDUSTRIES } from "@/data/companyData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries We Serve & Machine Vision Showcase",
  description:
    "Explore the industrial and agricultural sectors served by Wave Electroling Pvt. Ltd. and our machine vision inspection capabilities.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-[#F2F3F5] dark:bg-[#0B1226] min-h-screen text-[#222222] dark:text-slate-100 transition-colors duration-300">
      {/* Header Banner */}
      <section className="py-20 bg-white dark:bg-[#191E34] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#183883] dark:text-blue-400 uppercase tracking-wider font-bold">
              <span>Sector Specialization</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#222222] dark:text-white">
              Industries We Serve
            </h1>
            <div className="semi-divider" />
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
              Delivering customized industrial automation, machine vision, robotics, and
              agricultural mechanization systems tailored to rigorous manufacturing requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {INDUSTRIES.map((ind, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#191E34] border border-slate-200 dark:border-slate-700 hover:border-[#183883] rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full bg-slate-100 dark:bg-slate-900">
                    <Image src={ind.image} alt={ind.title} fill className="object-cover" />
                  </div>
                  <div className="p-6 space-y-2">
                    <h2 className="text-xl font-bold text-[#222222] dark:text-white">
                      {ind.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {ind.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#183883] dark:text-blue-400 hover:underline"
                  >
                    <span>Discuss Sector Solution</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* See Beyond the Surface — Machine Vision Showcase */}
      <section className="py-20 bg-[#191E34] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
              <Eye className="w-4 h-4" />
              <span>Machine Vision Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              See Beyond the Surface
            </h2>
            <div className="w-14 h-[3px] bg-blue-500 mt-3" />
            <p className="text-sm text-slate-300 pt-2">
              Intelligent image processing and camera-based inspection systems help identify defects,
              verify components and improve manufacturing quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Industrial Camera Inspection",
                desc: "High-resolution camera acquisition with calibrated illumination for dimensional and visual accuracy.",
              },
              {
                title: "OCR Character Recognition",
                desc: "Reading and verifying printed, engraved, dot-peen, and laser-marked chassis/serial codes.",
              },
              {
                title: "Barcode & QR Verification",
                desc: "High-speed code scanning, character count verification, and production traceability.",
              },
              {
                title: "Surface Defect Detection",
                desc: "AI and algorithmic detection of scratches, cracks, pits, and surface irregularities.",
              },
              {
                title: "Missing Component Detection",
                desc: "Automated presence and position verification before final packaging or assembly.",
              },
              {
                title: "Automatic OK / NG Classification",
                desc: "Real-time pass/fail decisions integrated with buzzer alarms, email alerts, and rejection gates.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#212742] border border-slate-700 hover:border-blue-500 p-6 rounded-sm transition-colors"
              >
                <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
