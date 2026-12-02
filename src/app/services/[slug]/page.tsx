import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, Factory, Cpu, ArrowUpRight } from "lucide-react";
import { DIVISIONS, COMPANY_INFO } from "@/data/companyData";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DIVISIONS.map((d) => ({
    slug: d.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const division = DIVISIONS.find((d) => d.slug === slug);
  if (!division) return { title: "Division Not Found" };

  return {
    title: `${division.title} | Engineering Division`,
    description: division.description,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const division = DIVISIONS.find((d) => d.slug === slug);

  if (!division) {
    notFound();
  }

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#081529] min-h-screen text-[#081529] dark:text-[#081529] dark:text-white transition-colors duration-300">
      {/* Header Banner */}
      <section className="relative py-20 bg-white dark:bg-[#0A2D66]/45 glass-panel border-b border-slate-200 dark:border-[#0066FF]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-[#081529] dark:text-white mb-6 space-x-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Engineering Divisions</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs px-2.5 py-1 bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full/20 text-[#0066FF] dark:text-[#00D4FF] border border-[#183883] dark:border-blue-500/30 rounded">
                DIVISION {division.number}
              </span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {division.tagline}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#081529] dark:text-white">
              {division.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {division.description}
            </p>
          </div>
        </div>
      </section>

      {/* Hero Visual & Highlights */}
      <section className="py-16 border-b border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden bg-zinc-900 border border-slate-200 dark:border-[#0066FF]/40">
              <Image
                src={division.heroImage}
                alt={division.title}
                fill
                priority
                className="object-cover filter contrast-[1.1]"
              />
            </div>
            <div className="lg:col-span-5 bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 p-6 rounded-2xl space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-[#0066FF] dark:text-[#00D4FF] font-semibold">
                Division Engineering Highlights
              </div>
              <ul className="space-y-3">
                {division.keyHighlights.map((hl, i) => (
                  <li key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-[#0066FF] dark:text-[#00D4FF] flex-shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-slate-200 dark:border-[#0066FF]/40">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#081529] dark:text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full hover:bg-[#0052CC] rounded-2xl transition-all"
                >
                  <span>Request Engineering Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services Sub-Sections */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-semibold mb-2">
              Capabilities In-Depth
            </div>
            <h2 className="text-3xl font-bold text-[#081529] dark:text-white tracking-tight">
              Detailed Engineering Solutions
            </h2>
          </div>

          <div className="space-y-12">
            {division.services.map((service) => (
              <div
                key={service.id}
                className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 rounded-2xl p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-[#0066FF]/40 gap-2">
                  <div>
                    <span className="font-mono text-xs text-[#0066FF] dark:text-[#00D4FF] font-semibold">
                      SECTION {service.number}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#081529] dark:text-white mt-0.5">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
                  {service.description}
                </p>

                {/* 3 Columns: Solutions, Applications, Benefits */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  {/* Solutions */}
                  <div className="bg-[#F5F7FA] dark:bg-[#081529]/80 p-5 rounded-2xl border border-slate-200 dark:border-[#0066FF]/40/80">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#0066FF] dark:text-[#00D4FF] font-semibold mb-3">
                      Our Solutions Include:
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {service.solutions.map((sol, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full flex-shrink-0 mt-1"></span>
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Applications */}
                  <div className="bg-[#F5F7FA] dark:bg-[#081529]/80 p-5 rounded-2xl border border-slate-200 dark:border-[#0066FF]/40/80">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-semibold mb-3">
                      Industrial Applications:
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {service.applications.map((app, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 flex-shrink-0 mt-0.5" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div className="bg-[#F5F7FA] dark:bg-[#081529]/80 p-5 rounded-2xl border border-slate-200 dark:border-[#0066FF]/40/80">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold mb-3">
                      Operational Benefits:
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {service.benefits.map((ben, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{ben}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Division Enquiry CTA */}
      <section className="py-16 bg-white dark:bg-[#0A2D66]/45 glass-panel border-t border-slate-200 dark:border-[#0A2D66] text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#081529] dark:text-white">
            Have a project in {division.title}?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            Our engineers can review your technical specifications, component samples, or workflow diagrams.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#081529] dark:text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full hover:bg-[#0052CC] rounded-2xl transition-all"
          >
            <span>Discuss This Division's Solutions</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
