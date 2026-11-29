import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { DIVISIONS } from "@/data/companyData";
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
      <section className="py-20 bg-white dark:bg-[#0A2D66]/45 border-b border-slate-200 dark:border-[#0066FF]/40">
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

      {/* Expandable service divisions */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {DIVISIONS.map((division) => (
            <details
              key={division.id}
              id={division.slug}
              className="group bg-white dark:bg-[#0A2D66]/55 border border-slate-200 dark:border-[#0066FF]/40 rounded-sm overflow-hidden hover:border-[#0066FF] dark:border-[#00D4FF]/40 transition-colors"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 lg:p-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF]">
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs px-2.5 py-1 bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white/20 text-[#0066FF] dark:text-[#00D4FF] border border-[#0066FF] dark:border-[#00D4FF]/30 rounded">
                      DIVISION {division.number}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {division.tagline}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#081529] dark:text-white">
                    {division.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                    {division.description}
                  </p>
                </div>
                <ChevronRight
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#0066FF] dark:text-[#00D4FF] transition-transform group-open:rotate-90"
                />
              </summary>

              <div className="border-t border-slate-200 dark:border-[#0066FF]/40 p-5 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 space-y-4">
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

                    <Link
                      href={`/services/${division.slug}`}
                      className="inline-flex items-center px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] hover:from-[#0052CC] hover:to-[#0077CC] rounded-sm transition-all"
                    >
                      <span>View Division Details</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-200 dark:border-[#0066FF]/40">
                      Comprehensive Sub-Services ({division.services.length})
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {division.services.map((service) => (
                        <div
                          key={service.id}
                          className="bg-[#F5F7FA] dark:bg-[#081529]/80 border border-slate-200 dark:border-[#0066FF]/40/80 p-4 rounded-sm flex flex-col justify-between space-y-3"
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
                                  <span className="w-1 h-1 rounded-full bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white flex-shrink-0"></span>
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
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
