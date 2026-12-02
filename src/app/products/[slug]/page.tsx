import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert, Cpu, Wrench, Layers } from "lucide-react";
import { FEATURED_PRODUCTS, COMPANY_INFO } from "@/data/companyData";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FEATURED_PRODUCTS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const prod = FEATURED_PRODUCTS.find((p) => p.slug === slug);
  if (!prod) return { title: "Product Not Found" };

  return {
    title: `${prod.name} | Engineering Solutions`,
    description: prod.overview,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = FEATURED_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#081529] min-h-screen text-[#081529] dark:text-[#081529] dark:text-white transition-colors duration-300">
      {/* Banner */}
      <section className="py-20 bg-white dark:bg-[#0A2D66]/45 glass-panel border-b border-slate-200 dark:border-[#0066FF]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-[#081529] dark:text-white mb-6 space-x-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products Catalogue</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs px-2.5 py-1 bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full/20 text-[#0066FF] dark:text-[#00D4FF] border border-[#183883] dark:border-blue-500/30 rounded">
              {product.category}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#081529] dark:text-white">
              {product.name}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              {product.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Visual & Specs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden bg-zinc-900 border border-slate-200 dark:border-[#0066FF]/40">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover filter contrast-[1.1]"
                />
              </div>

              {/* Technical Specifications Table */}
              <div className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-mono uppercase tracking-wider text-[#0066FF] dark:text-[#00D4FF] font-semibold">
                  Technical Specifications
                </h3>
                <div className="divide-y divide-zinc-800 text-xs">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="py-2.5 flex justify-between gap-4">
                      <span className="font-mono text-slate-500 dark:text-slate-400">{key}</span>
                      <span className="text-slate-700 dark:text-slate-200 text-right font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Overview & Engineering Breakdown */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-semibold mb-2">
                  System Overview
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{product.overview}</p>
              </div>

              <div className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 p-6 rounded-2xl">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-semibold mb-2">
                  Working Principle & Inspection Architecture
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {product.workingPrinciple}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#081529] dark:text-white font-semibold mb-3">
                  Main Technical Features
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-[#0066FF] dark:text-[#00D4FF] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold mb-3">
                  Verified Engineering Benefits
                </h3>
                <ul className="space-y-2">
                  {product.benefits.map((ben, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-[#0066FF]/40">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#081529] dark:text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full hover:bg-[#0052CC] rounded-2xl transition-all"
                >
                  <span>Request Custom Quotation & Demo</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
