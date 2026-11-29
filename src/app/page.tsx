import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Scan,
  Eye,
  Cpu,
  Bot,
  ShieldCheck,
  Target,
  Compass,
  Wrench,
} from "lucide-react";
import {
  COMPANY_INFO,
  DIVISIONS,
  FEATURED_PRODUCTS,
} from "@/data/companyData";
import HeroSlider from "@/components/home/HeroSlider";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#0B1226] text-[#222222] dark:text-slate-100 transition-colors duration-300">
      {/* =========================================================================
          1. HERO SLIDER
      ========================================================================= */}
      <HeroSlider />

      {/* =========================================================================
          2. OVERLAPPING 5-COLUMN FEATURES BAR
      ========================================================================= */}
      <section className="relative z-20 -mt-10 lg:-mt-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white dark:bg-[#191E34] border border-slate-200 dark:border-slate-700 shadow-xl rounded-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-700">
            {[
              {
                icon: <Scan className="w-7 h-7 text-[#183883] dark:text-blue-400" />,
                title: "Highly Precise Measurement",
              },
              {
                icon: <Eye className="w-7 h-7 text-[#183883] dark:text-blue-400" />,
                title: "Real-Time Visual Inspection",
              },
              {
                icon: <ShieldCheck className="w-7 h-7 text-[#183883] dark:text-blue-400" />,
                title: "360° Quality Checking",
              },
              {
                icon: <Bot className="w-7 h-7 text-[#183883] dark:text-blue-400" />,
                title: "Automated OK / NG Sorting",
              },
              {
                icon: <Wrench className="w-7 h-7 text-[#183883] dark:text-blue-400" />,
                title: "Custom Turnkey Systems",
              },
            ].map((feat, idx) => (
              <div
                key={idx}
                className="group p-5 sm:p-6 flex items-center space-x-4 hover:bg-[#F2F3F5] dark:hover:bg-[#111936] transition-colors border-b-2 border-transparent hover:border-[#183883]"
              >
                <div className="flex-shrink-0">{feat.icon}</div>
                <span className="text-sm font-bold text-[#222222] dark:text-white leading-snug">
                  {feat.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. WELCOME / ABOUT SECTION
      ========================================================================= */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0B1226]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#183883] dark:text-blue-400">
                  About Our Company
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] dark:text-white mt-1.5">
                  Welcome to Wave Electroling
                </h2>
                <div className="semi-divider mt-3" />
              </div>

              <p className="text-base text-[#555555] dark:text-slate-300 leading-relaxed">
                Wave Electroling Pvt. Ltd. is an engineering and technology solutions company based in
                Baramati, Maharashtra, focused on developing customized systems in Industrial
                Automation, Machine Vision, Image Processing, Robotics, Electronics and Agricultural
                Technology.
              </p>
              <p className="text-sm text-[#848484] dark:text-slate-400 leading-relaxed">
                We combine engineering expertise, intelligent technologies and practical development to
                create reliable, application-oriented hardware and software solutions for modern
                manufacturing and agriculture.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  "01. Engineering Expertise",
                  "02. Intelligent Technologies",
                  "03. Application-Oriented",
                ].map((pt, i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-2 text-xs font-bold text-[#183883] dark:text-blue-300 bg-[#F2F3F5] dark:bg-[#191E34] px-3 py-2.5 rounded-sm border border-slate-200 dark:border-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  href="/about"
                  className="inline-flex items-center px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#183883] hover:bg-[#122b66] rounded-sm transition-colors"
                >
                  <span>Discover Our Company</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative p-3 bg-[#F2F3F5] dark:bg-[#191E34] border border-slate-200 dark:border-slate-700 rounded-sm shadow-lg">
                <div className="relative h-80 sm:h-96 w-full overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop"
                    alt="Machine Vision Camera & Optical Inspection"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="bg-[#183883] text-white px-5 py-3.5 mt-3 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Engineering That Solves Real Problems
                  </span>
                  <Cpu className="w-4 h-4 text-blue-200" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. CORPORATE CAPABILITY BAND
      ========================================================================= */}
      <section className="py-12 bg-[#183883] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { label: "6 Core Engineering Divisions", sub: "Vision, Robotics, PCB, Auto, Agri, Custom" },
              { label: "Integrated Hardware & Software", sub: "Embedded Firmware + Python/OpenCV" },
              { label: "Application-Oriented Design", sub: "Built for Shop-Floor & Nursery Use" },
              { label: "Baramati, Maharashtra HQ", sub: "Serving Industrial & Agri Clients" },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1 px-2">
                <div className="text-base sm:text-lg font-extrabold text-white">{item.label}</div>
                <div className="text-xs text-blue-100">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. OUR PRODUCTS
      ========================================================================= */}
      <section className="py-20 bg-[#F2F3F5] dark:bg-[#111936] border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#183883] dark:text-blue-400">
              Engineered Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] dark:text-white">
              Our Products
            </h2>
            <div className="semi-divider mx-auto mt-3" />
            <p className="text-sm text-[#848484] dark:text-slate-300 pt-2">
              Specialized industrial inspection systems, agricultural automation machinery, and
              vision-guided robotics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {FEATURED_PRODUCTS.map((product) => {
              const isAgri = product.category.toLowerCase().includes("agricult");
              return (
                <div
                  key={product.id}
                  className="group bg-white dark:bg-[#191E34] border border-slate-200 dark:border-slate-700 hover:border-[#183883] dark:hover:border-blue-500 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-52 w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        className={`absolute top-3 left-3 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white rounded-sm ${
                          isAgri ? "bg-[#22C55E]" : "bg-[#183883]"
                        }`}
                      >
                        {product.category}
                      </div>
                    </div>
                    <div className="p-6 space-y-2.5">
                      <h3 className="text-lg font-bold text-[#222222] dark:text-white group-hover:text-[#183883] dark:group-hover:text-blue-400 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#848484] dark:text-slate-300 line-clamp-3 leading-relaxed">
                        {product.overview}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#183883] dark:text-blue-400 hover:underline"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                    <Link
                      href="/contact"
                      className="text-xs font-semibold text-[#848484] dark:text-slate-400 hover:text-[#183883] dark:hover:text-white"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#183883] hover:bg-[#122b66] rounded-sm transition-colors"
            >
              <span>View All Products & Specifications</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. OUR CORE DIVISIONS & TECHNOLOGIES (Single-line Right-to-Left Moving Marquee)
      ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#0B1226] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#183883] dark:text-blue-400">
              Engineering Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] dark:text-white">
              Our Core Divisions & Technologies
            </h2>
            <div className="semi-divider mx-auto mt-3" />
          </div>
        </div>

        {/* Continuous Right-to-Left Single-Line Track (Pauses on Hover) */}
        <div className="relative w-full overflow-hidden py-2">
          <div className="animate-marquee-rtl gap-6 px-3">
            {[...DIVISIONS, ...DIVISIONS].map((division, index) => {
              const isAgri = division.slug.includes("agriculture");
              return (
                <div
                  key={`${division.id}-${index}`}
                  className="w-[340px] sm:w-[370px] flex-shrink-0 group bg-white dark:bg-[#191E34] border border-slate-200 dark:border-slate-700 hover:border-[#183883] rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 w-full bg-slate-100 dark:bg-slate-900">
                      <Image
                        src={division.heroImage}
                        alt={division.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        className={`absolute bottom-0 left-0 px-3 py-1 text-xs font-mono font-bold text-white ${
                          isAgri ? "bg-[#22C55E]" : "bg-[#183883]"
                        }`}
                      >
                        DIV {division.number}
                      </div>
                    </div>
                    <div className="p-5 space-y-2.5">
                      <h3 className="text-base font-bold text-[#222222] dark:text-white group-hover:text-[#183883] dark:group-hover:text-blue-400 transition-colors">
                        {division.title}
                      </h3>
                      <p className="text-xs text-[#848484] dark:text-slate-300 line-clamp-2 leading-relaxed">
                        {division.description}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {division.services.slice(0, 3).map((s) => (
                          <li
                            key={s.id}
                            className="flex items-center space-x-2 text-xs text-[#555555] dark:text-slate-300"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                isAgri ? "bg-[#22C55E]" : "bg-[#183883] dark:bg-blue-400"
                              }`}
                            />
                            <span className="truncate">{s.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <Link
                      href={`/services/${division.slug}`}
                      className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#183883] dark:text-blue-400 hover:underline"
                    >
                      <span>Explore Division</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. VISION & MISSION
      ========================================================================= */}
      <section className="py-16 bg-[#F2F3F5] dark:bg-[#111936] border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-[#191E34] border-l-4 border-l-[#183883] border border-slate-200 dark:border-slate-700 p-8 rounded-sm shadow-sm space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#183883] dark:text-blue-400">
                <Target className="w-4 h-4" />
                <span>Our Vision</span>
              </div>
              <p className="text-sm sm:text-base text-[#222222] dark:text-slate-200 leading-relaxed">
                &ldquo;{COMPANY_INFO.vision}&rdquo;
              </p>
            </div>

            <div className="bg-white dark:bg-[#191E34] border-l-4 border-l-[#183883] border border-slate-200 dark:border-slate-700 p-8 rounded-sm shadow-sm space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#183883] dark:text-blue-400">
                <Compass className="w-4 h-4" />
                <span>Our Mission</span>
              </div>
              <p className="text-sm sm:text-base text-[#222222] dark:text-slate-200 leading-relaxed">
                &ldquo;{COMPANY_INFO.mission}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. CALL TO ACTION BAR
      ========================================================================= */}
      <section className="py-16 bg-[#183883] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Have an Engineering Challenge?
            </h2>
            <p className="text-sm sm:text-base text-blue-100">
              Let&apos;s discuss how our engineering and technology capabilities can help develop the
              right solution for your application.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#183883] bg-white hover:bg-[#F2F3F5] rounded-sm transition-colors shadow-md"
            >
              <span>Discuss Your Requirement</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white border-2 border-white hover:bg-white hover:text-[#183883] rounded-sm transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
