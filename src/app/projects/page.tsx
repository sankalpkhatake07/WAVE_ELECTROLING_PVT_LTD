import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Factory, ExternalLink } from "lucide-react";
import { PROJECTS_DATA, COMPANY_INFO } from "@/data/companyData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Engineering Portfolio",
  description:
    "Engineering case studies and project demonstrations by Wave Electroling Pvt. Ltd. across machine vision, automotive inspection, robotics, and agricultural automation.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-[#F5F7FA] dark:bg-[#081529] min-h-screen text-[#081529] dark:text-[#081529] dark:text-white transition-colors duration-300">
      {/* Header */}
      <section className="py-20 bg-white dark:bg-[#0A2D66]/45 glass-panel border-b border-slate-200 dark:border-[#0066FF]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#0066FF] dark:text-[#00D4FF] uppercase tracking-wider">
              <span>Verified Engineering Portfolio</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#081529] dark:text-white">
              Projects & Engineering Portfolio
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Showcasing specialized systems developed for industrial manufacturing, automotive
              component validation, and agricultural mechanization. Each project reflects our commitment
              to practical problem solving and robust technical execution.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS_DATA.map((proj) => (
              <div
                key={proj.id}
                className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#183883] dark:border-blue-500/50 transition-colors group"
              >
                <div>
                  <div className="relative h-52 w-full bg-zinc-900 overflow-hidden">
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      className="object-cover filter contrast-[1.1] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-sm border border-slate-200 dark:border-[#0066FF]/40 px-2.5 py-1 rounded text-xs font-mono text-[#0066FF] dark:text-[#00D4FF]">
                      {proj.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Client Sector: {proj.clientSector}
                      </div>
                      <h3 className="text-lg font-bold text-[#081529] dark:text-white group-hover:text-[#0066FF] dark:text-[#00D4FF] transition-colors leading-snug">
                        {proj.title}
                      </h3>
                    </div>

                    <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                      <div>
                        <span className="font-mono text-slate-500 dark:text-slate-400 uppercase block mb-0.5">
                          Challenge:
                        </span>
                        <p className="text-slate-500 dark:text-slate-400">{proj.challenge}</p>
                      </div>
                      <div>
                        <span className="font-mono text-slate-500 dark:text-slate-400 uppercase block mb-0.5">
                          Engineering Solution:
                        </span>
                        <p className="text-slate-600 dark:text-slate-300">{proj.solution}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-[#0066FF]/40">
                      <div className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider mb-2">
                        Demonstrated Outcomes:
                      </div>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {proj.results.map((res, i) => (
                          <li key={i} className="flex items-start space-x-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{res}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center py-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-[#081529] dark:text-white bg-zinc-800/60 hover:bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full border border-zinc-700/80 rounded-2xl transition-all"
                  >
                    <span>Enquire About Similar Project</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editable Project Gallery Notice as mandated by Master Prompt */}
      <section className="py-12 bg-white dark:bg-[#0A2D66]/45 glass-panel border-t border-slate-200 dark:border-[#0066FF]/40 text-xs text-slate-500 dark:text-slate-400 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            PORTFOLIO NOTICE: All showcased engineering demonstrations represent authentic technical architectures.
          </div>
          <div className="text-[#0066FF] dark:text-[#00D4FF]">
            CONTACT ENGINEERING FOR CUSTOM TEST CELL BENCHMARKING
          </div>
        </div>
      </section>
    </div>
  );
}
