import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield, Target, Compass, Award, Cpu, Bot, Factory } from "lucide-react";
import { COMPANY_INFO, DIVISIONS, DEVELOPMENT_PROCESS } from "@/data/companyData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Wave Electroling Pvt. Ltd. - Our engineering vision, mission, commitment, and capabilities in machine vision, robotics, and industrial automation.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#F5F7FA] dark:bg-[#081529] min-h-screen text-[#081529] dark:text-[#081529] dark:text-white transition-colors duration-300">
      {/* Header Banner */}
      <section className="relative py-20 bg-white dark:bg-[#0A2D66]/45 glass-panel border-b border-slate-200 dark:border-[#0066FF]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#0066FF] dark:text-[#00D4FF] uppercase tracking-wider">
              <span>Engineering Corporate Profile</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#081529] dark:text-white">
              Engineering the Future Through Innovation
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Wave Electroling Pvt. Ltd. is an engineering and technology solutions company based in
              Baramati, Maharashtra, focused on developing innovative systems in Industrial
              Automation, Machine Vision, Image Processing, Robotics, Electronics and Agricultural
              Technology.
            </p>
          </div>
        </div>
      </section>

      {/* Company Philosophy & Core Commitment */}
      <section className="py-20 border-b border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-semibold">
                Company Philosophy
              </div>
              <h2 className="text-3xl font-bold text-[#081529] dark:text-white tracking-tight">
                Practical Innovation. Purposeful Development.
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                We specialize in designing and developing customized hardware and software solutions
                that address real-world industrial and agricultural challenges. Our approach combines
                engineering expertise, intelligent technologies and practical innovation to develop
                efficient, reliable and application-oriented solutions.
              </p>
              
              <div className="bg-white dark:bg-[#0A2D66]/45 glass-panel border-l-4 border-l-[#183883] border border-slate-200 dark:border-[#0066FF]/40 p-6 rounded-2xl">
                <h3 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 font-semibold">
                  Our Company Commitment
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed italic">
                  "{COMPANY_INFO.commitment}"
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0066FF] dark:text-[#00D4FF] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#081529] dark:text-white">Application-Oriented</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Designed specifically for shop-floor conditions and nursery use.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0066FF] dark:text-[#00D4FF] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#081529] dark:text-white">Full-Stack Capability</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Hardware, firmware, optical setups and software under one roof.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual representation */}
            <div className="lg:col-span-5 relative h-96 w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-[#0066FF]/40 bg-zinc-900">
              <Image
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop"
                alt="Engineering lab and inspection equipment"
                fill
                className="object-cover filter contrast-[1.1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white dark:bg-[#0A2D66]/45 glass-panel/90 backdrop-blur-md border border-slate-200 dark:border-[#0066FF]/40 rounded text-xs font-mono text-slate-600 dark:text-slate-300">
                <div className="text-[#0066FF] dark:text-[#00D4FF] font-bold">WAVE ELECTROLING PVT. LTD.</div>
                <div>BARAMATI, PUNE, MAHARASHTRA, INDIA</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Split Cards */}
      <section className="py-20 bg-white dark:bg-[#0A2D66]/45 glass-panel border-b border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 p-8 rounded-2xl space-y-4">
              <div className="w-10 h-10 rounded bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full/20 flex items-center justify-center text-[#0066FF] dark:text-[#00D4FF]">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-[#081529] dark:text-white">Our Vision</h3>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                "{COMPANY_INFO.vision}"
              </p>
            </div>

            <div className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 p-8 rounded-2xl space-y-4">
              <div className="w-10 h-10 rounded bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-[#081529] dark:text-white">Our Mission</h3>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                "{COMPANY_INFO.mission}"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Capabilities & Divisions */}
      <section className="py-20 border-b border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-semibold mb-2">
              Capabilities
            </div>
            <h2 className="text-3xl font-bold text-[#081529] dark:text-white tracking-tight">
              Our Core Business Divisions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIVISIONS.map((div) => (
              <div
                key={div.id}
                className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 p-6 rounded-2xl hover:border-[#183883] dark:border-blue-500/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-[#0066FF] dark:text-[#00D4FF]">{div.number}</span>
                    <span className="text-[11px] font-mono uppercase text-zinc-500">{div.services.length} Core Services</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#081529] dark:text-white">{div.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{div.description}</p>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-200 dark:border-[#0066FF]/40">
                  <Link
                    href={`/services/${div.slug}`}
                    className="text-xs font-mono text-[#0066FF] dark:text-[#00D4FF] hover:text-[#081529] dark:text-white flex items-center space-x-1"
                  >
                    <span>View Division Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Methodology */}
      <section className="py-20 bg-white dark:bg-[#0A2D66]/45 glass-panel border-b border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-semibold">
              Process
            </div>
            <h2 className="text-3xl font-bold text-[#081529] dark:text-white tracking-tight">
              Our Development Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {DEVELOPMENT_PROCESS.map((stage) => (
              <div key={stage.step} className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 p-6 rounded-2xl">
                <div className="font-mono text-2xl font-bold text-[#0066FF] dark:text-[#00D4FF] mb-2">{stage.step}</div>
                <h3 className="text-lg font-bold text-[#081529] dark:text-white">{stage.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#081529] dark:text-white">Partner with Wave Electroling</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            Discuss customized industrial automation, machine vision, or agricultural equipment with our engineering team.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#081529] dark:text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full hover:bg-[#0052CC] rounded-2xl transition-all"
          >
            <span>Connect With Us</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
