import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { DIVISIONS, COMPANY_INFO } from "@/data/companyData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Services & Technology Divisions",
  description:
    "Explore Wave Electroling Pvt. Ltd.'s engineering capabilities: Machine Vision, Robotics, Electronics, Automotive Inspection, Agricultural Technology and Custom Solutions.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#F5F7FA] dark:bg-[#081529] min-h-screen text-[#081529] dark:text-[#081529] dark:text-white transition-colors duration-300">
      {/* Header */}
      <section className="py-20 bg-white dark:bg-[#0A2D66]/45 glass-panel border-b border-slate-200 dark:border-[#0066FF]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#0066FF] dark:text-[#00D4FF] uppercase tracking-wider">
              <span>Engineering & Technology Solutions</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#081529] dark:text-white">
              Our Engineering Capabilities
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Wave Electroling Pvt. Ltd. provides customized engineering and technology solutions
              across Machine Vision, Robotics, Electronics, Automotive Inspection, Agricultural
              Technology and Industrial Automation.
            </p>
          </div>
        </div>
      </section>

      {/* Six Divisions Detailed List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {DIVISIONS.map((division) => (
            <div
              key={division.id}
              id={division.slug}
              className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 rounded-2xl overflow-hidden p-6 lg:p-10 hover:border-[#183883] dark:border-blue-500/40 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Division Info */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-xs px-2.5 py-1 bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full/20 text-[#0066FF] dark:text-[#00D4FF] border border-[#183883] dark:border-blue-500/30 rounded">
                      DIVISION {division.number}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {division.tagline}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-[#081529] dark:text-white">
                    {division.title}
                  </h2>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {division.description}
                  </p>

                  <div className="relative h-60 w-full rounded overflow-hidden bg-zinc-900 border border-slate-200 dark:border-[#0066FF]/40">
                    <Image
                      src={division.heroImage}
                      alt={division.title}
                      fill
                      className="object-cover filter contrast-[1.1]"
                    />
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/services/${division.slug}`}
                      className="inline-flex items-center px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#081529] dark:text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full hover:bg-[#0052CC] rounded-2xl transition-all"
                    >
                      <span>Explore Dedicated Division Page</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </div>
                </div>

                {/* Sub-Services Grid */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-200 dark:border-[#0066FF]/40">
                    Comprehensive Sub-Services ({division.services.length})
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {division.services.map((service) => (
                      <div
                        key={service.id}
                        className="bg-[#F5F7FA] dark:bg-[#081529]/80 border border-slate-200 dark:border-[#0066FF]/40/80 p-4 rounded-2xl flex flex-col justify-between space-y-3"
                      >
                        <div>
                          <div className="font-mono text-xs text-[#0066FF] dark:text-[#00D4FF] mb-1">
                            {service.number}
                          </div>
                          <h3 className="text-sm font-bold text-[#081529] dark:text-white">{service.title}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                            {service.description}
                          </p>
                        </div>

                        <div>
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase mb-1">
                            Solutions:
                          </div>
                          <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
                            {service.solutions.slice(0, 3).map((sol, i) => (
                              <li key={i} className="flex items-center space-x-1.5 truncate">
                                <span className="w-1 h-1 rounded-full bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full flex-shrink-0"></span>
                                <span className="truncate">{sol}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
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
