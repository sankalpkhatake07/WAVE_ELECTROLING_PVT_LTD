import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, SlidersHorizontal, ShieldCheck } from "lucide-react";
import { FEATURED_PRODUCTS } from "@/data/companyData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products & Engineering Solutions",
  description:
    "Product catalogue of Wave Electroling Pvt. Ltd.: Sugarcane Bud Cutting Machines, Flat and Round Drip Inspection Systems, Automotive OCR Inspection, and Vision-Guided Robotics.",
};

export default function ProductsPage() {
  return (
    <div className="bg-[#F5F7FA] dark:bg-[#081529] min-h-screen text-[#081529] dark:text-[#081529] dark:text-white transition-colors duration-300">
      {/* Header */}
      <section className="py-20 bg-white dark:bg-[#0A2D66]/45 glass-panel border-b border-slate-200 dark:border-[#0066FF]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#0066FF] dark:text-[#00D4FF] uppercase tracking-wider">
              <span>Standard & Custom Equipment</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#081529] dark:text-white">
              Products & Engineering Solutions
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Explore our turnkey machine vision systems, automated agricultural machinery,
              automotive electrical test benches, and vision-guided robotic cells designed and
              built in Baramati, Maharashtra.
            </p>
          </div>
        </div>
      </section>

      {/* Product List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {FEATURED_PRODUCTS.map((prod, idx) => (
            <div
              key={prod.id}
              id={prod.slug}
              className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 rounded-2xl overflow-hidden p-6 lg:p-10 hover:border-[#183883] dark:border-blue-500/40 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div
                  className={`lg:col-span-5 relative h-72 sm:h-96 w-full rounded overflow-hidden bg-zinc-900 border border-slate-200 dark:border-[#0066FF]/40 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    fill
                    className="object-cover filter contrast-[1.1]"
                  />
                  <div className="absolute top-4 left-4 font-mono text-xs px-3 py-1 bg-black/80 backdrop-blur-sm text-[#0066FF] dark:text-[#00D4FF] border border-slate-200 dark:border-[#0066FF]/40 rounded">
                    {prod.category}
                  </div>
                </div>

                <div className={`lg:col-span-7 space-y-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#081529] dark:text-white tracking-tight">
                      {prod.name}
                    </h2>
                    <p className="text-sm font-medium text-[#0066FF] dark:text-[#00D4FF] mt-1">{prod.tagline}</p>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{prod.overview}</p>

                  <div className="bg-[#F5F7FA] dark:bg-[#081529]/80 p-4 rounded-2xl border border-slate-200 dark:border-[#0066FF]/40">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      Working Principle:
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {prod.workingPrinciple}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                        Features:
                      </div>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {prod.features.slice(0, 4).map((f, i) => (
                          <li key={i} className="flex items-start space-x-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0066FF] dark:text-[#00D4FF] flex-shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                        Key Applications:
                      </div>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {prod.applications.slice(0, 4).map((a, i) => (
                          <li key={i} className="flex items-start space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full flex-shrink-0 mt-1.5"></span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/products/${prod.slug}`}
                      className="inline-flex items-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#081529] dark:text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full hover:bg-[#0052CC] rounded-2xl transition-all"
                    >
                      <span>Full Technical Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-2" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-[#081529] dark:text-white border border-zinc-700 hover:bg-zinc-800 rounded-2xl transition-all"
                    >
                      <span>Submit Commercial Enquiry</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
