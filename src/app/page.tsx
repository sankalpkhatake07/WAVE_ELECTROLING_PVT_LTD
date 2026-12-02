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
import ManualCarousel from "@/components/home/ManualCarousel";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F5F7FA] text-[#081529] dark:bg-[#081529] dark:text-white transition-colors duration-300">
      {/* =========================================================================
          1. HERO SLIDER
      ========================================================================= */}
      <HeroSlider />

      {/* =========================================================================
          2. OVERLAPPING 5-COLUMN FEATURES BAR
      ========================================================================= */}
      <section className="relative z-20 -mt-10 lg:-mt-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white/95 dark:bg-[#0A2D66]/75 glass-panel border border-slate-200 dark:border-[#00D4FF]/35 shadow-2xl rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-[#00D4FF]/20">
            {[
              {
                num: "01",
                icon: <Scan className="w-5 h-5 text-white" />,
                title: "Highly Precise Measurement",
              },
              {
                num: "02",
                icon: <Eye className="w-5 h-5 text-white" />,
                title: "Real-Time Visual Inspection",
              },
              {
                num: "03",
                icon: <ShieldCheck className="w-5 h-5 text-white" />,
                title: "360° Quality Checking",
              },
              {
                num: "04",
                icon: <Bot className="w-5 h-5 text-white" />,
                title: "Automated OK / NG Sorting",
              },
              {
                num: "05",
                icon: <Wrench className="w-5 h-5 text-white" />,
                title: "Custom Turnkey Systems",
              },
            ].map((feat, idx) => (
              <div
                key={idx}
                className="group relative p-5 flex items-center space-x-3.5 hover:bg-[#F5F7FA] dark:hover:bg-[#081529]/60 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0066FF] to-[#0A2D66] border border-[#00D4FF]/40 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(0,102,255,0.35)] group-hover:scale-105 transition-transform">
                  {feat.icon}
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#0066FF] dark:text-[#00D4FF] block">
                    CAPABILITY {feat.num}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#081529] dark:text-white leading-snug">
                    {feat.title}
                  </span>
                </div>
                <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-[#0066FF] to-[#00D4FF] transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. WELCOME / ABOUT SECTION
      ========================================================================= */}
      <section className="py-16 lg:py-24 bg-[#F5F7FA] dark:bg-[#081529] circuit-bg-light dark:circuit-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="inline-flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#0066FF] dark:text-[#00D4FF]">
                  <span className="w-2 h-2 rounded-full bg-[#0066FF] dark:bg-[#00D4FF]" />
                  <span>About Our Company</span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#081529] dark:text-white mt-2">
                  Welcome to Wave Electroling
                </h2>
                <div className="semi-divider mt-3" />
              </div>

              <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                Wave Electroling Pvt. Ltd. is an engineering and technology solutions company based in
                Baramati, Maharashtra, focused on developing customized systems in Industrial
                Automation, Machine Vision, Image Processing, Robotics, Electronics and Agricultural
                Technology.
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                We combine engineering expertise, intelligent technologies and practical development to
                create reliable, application-oriented hardware and software solutions for modern
                manufacturing and agriculture.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                {[
                  { code: "01", label: "Engineering Expertise" },
                  { code: "02", label: "Intelligent Technologies" },
                  { code: "03", label: "Application-Oriented" },
                ].map((pt, i) => (
                  <div
                    key={i}
                    className="hover-glow-blue flex items-center space-x-2.5 text-xs font-bold text-[#081529] dark:text-white bg-white dark:bg-[#0A2D66]/45 glass-panel px-4 py-3 rounded-xl border border-slate-200 dark:border-[#0066FF]/40 shadow-sm"
                  >
                    <span className="font-mono text-[#0066FF] dark:text-[#00D4FF]">{pt.code}</span>
                    <CheckCircle2 className="w-4 h-4 text-[#0066FF] dark:text-[#00D4FF] flex-shrink-0" />
                    <span>{pt.label}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  href="/about"
                  className="inline-flex items-center px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] hover:from-[#0052CC] hover:to-[#0077CC] rounded-full transition-all shadow-[0_0_20px_rgba(0,102,255,0.4)] group"
                >
                  <span>Discover Our Company</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="hover-glow-blue relative p-3 bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 rounded-2xl shadow-xl">
                <div className="relative h-80 sm:h-96 w-full overflow-hidden rounded-xl bg-[#081529]">
                  <Image
                    src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop"
                    alt="Machine Vision Camera & Optical Inspection"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-[#081529]/85 backdrop-blur-md border border-[#00D4FF]/40 text-[10px] font-mono text-[#00D4FF] rounded-full flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                    <span>OPTICAL SENSOR // CALIBRATED</span>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-[#081529] to-[#0A2D66] text-white px-5 py-3.5 mt-3 rounded-xl flex items-center justify-between border border-[#00D4FF]/30">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider">
                    Engineering That Solves Real Problems
                  </span>
                  <Cpu className="w-4 h-4 text-[#00D4FF]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. CORPORATE CAPABILITY BAND
      ========================================================================= */}
      <section className="py-12 bg-gradient-to-r from-[#081529] via-[#0A2D66] to-[#081529] text-white border-y border-[#00D4FF]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { code: "DIV-06", label: "6 Core Engineering Divisions", sub: "Vision, Robotics, PCB, Auto, Agri, Custom" },
              { code: "HW+SW", label: "Integrated Hardware & Software", sub: "Embedded Firmware + Python/OpenCV" },
              { code: "TURNKEY", label: "Application-Oriented Design", sub: "Built for Shop-Floor & Nursery Use" },
              { code: "INDIA", label: "Baramati, Maharashtra HQ", sub: "Serving Industrial & Agri Clients" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white/5 border border-[#00D4FF]/25 glass-panel space-y-1"
              >
                <div className="text-[10px] font-mono text-[#00D4FF] tracking-widest">
                  {item.code}
                </div>
                <div className="text-sm sm:text-base font-extrabold text-white">{item.label}</div>
                <div className="text-xs text-slate-300">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. OUR PRODUCTS
      ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#061021] border-b border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#0066FF] dark:text-[#00D4FF]">
              Engineered Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#081529] dark:text-white">
              Our Products
            </h2>
            <div className="semi-divider mx-auto mt-3" />
            <p className="text-sm text-slate-600 dark:text-slate-300 pt-2">
              Specialized industrial inspection systems, agricultural automation machinery, and
              vision-guided robotics.
            </p>
          </div>

          <ManualCarousel label="products">
            {FEATURED_PRODUCTS.map((product, idx) => {
              const isAgri = product.category.toLowerCase().includes("agricult");
              return (
                <div
                  key={product.id}
                  className={`home-carousel-slide hover-glow-blue group bg-[#F5F7FA] dark:bg-[#0A2D66]/45 glass-panel border ${
                    isAgri
                      ? "border-[#22C55E]/40 hover:border-[#22C55E]"
                      : "border-slate-200 dark:border-[#0066FF]/40 hover:border-[#00D4FF]"
                  } rounded-2xl overflow-hidden shadow-md flex flex-col justify-between`}
                >
                  <div>
                    <div className="relative h-52 w-full bg-[#081529] overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/75 via-transparent to-transparent" />
                      <div
                        className={`absolute top-3 left-3 px-3 py-1 text-[11px] font-mono rounded-full backdrop-blur-md border bg-[#081529]/85 ${
                          isAgri
                            ? "border-[#22C55E]/60 text-[#22C55E]"
                            : "border-[#00D4FF]/50 text-[#00D4FF]"
                        }`}
                      >
                        {product.category}
                      </div>
                      <div className="absolute bottom-2.5 right-3 font-mono text-[10px] text-white/85 bg-[#081529]/75 px-2.5 py-0.5 rounded-full">
                        SYS-0{idx + 1}
                      </div>
                    </div>
                    <div className="p-6 space-y-2.5">
                      <h3 className="text-lg font-bold text-[#081529] dark:text-white group-hover:text-[#0066FF] dark:group-hover:text-[#00D4FF] transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                        {product.overview}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-3 border-t border-slate-200/80 dark:border-[#0066FF]/25">
                    <Link
                      href={`/products/${product.slug}`}
                      className={`flex-1 inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold text-white rounded-full transition-all ${
                        isAgri
                          ? "bg-[#22C55E] hover:bg-emerald-600"
                          : "bg-gradient-to-r from-[#0066FF] to-[#00A3FF] hover:from-[#0052CC] hover:to-[#0088FF] shadow-[0_0_15px_rgba(0,102,255,0.3)]"
                      }`}
                    >
                      <span>View Specs</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                    <Link
                      href="/contact"
                      className="px-4 py-2.5 text-xs font-bold text-[#0066FF] dark:text-[#00D4FF] border border-[#0066FF]/40 dark:border-[#00D4FF]/40 hover:bg-[#0066FF]/10 rounded-full transition-all"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              );
            })}
          </ManualCarousel>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] hover:from-[#0052CC] hover:to-[#0077CC] rounded-full transition-all shadow-[0_0_22px_rgba(0,102,255,0.4)]"
            >
              <span>View All Products & Specifications</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. OUR CORE DIVISIONS & TECHNOLOGIES
      ========================================================================= */}
      <section className="py-20 bg-[#F5F7FA] dark:bg-[#081529] overflow-hidden circuit-bg-light dark:circuit-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#0066FF] dark:text-[#00D4FF]">
              Engineering Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#081529] dark:text-white">
              Our Core Divisions & Technologies
            </h2>
            <div className="semi-divider mx-auto mt-3" />
          </div>
        </div>

        <ManualCarousel label="core divisions" className="relative w-full overflow-hidden py-3">
            {DIVISIONS.map((division) => {
              const isAgri = division.slug.includes("agriculture");
              return (
                <div
                  key={division.id}
                  className={`home-carousel-slide hover-glow-blue group bg-white dark:bg-[#0A2D66]/60 glass-panel border ${
                    isAgri
                      ? "border-[#22C55E]/40 hover:border-[#22C55E]"
                      : "border-slate-200 dark:border-[#0066FF]/40 hover:border-[#00D4FF]"
                  } rounded-2xl overflow-hidden shadow-md flex flex-col justify-between`}
                >
                  <div>
                    <div className="relative h-44 w-full bg-[#081529]">
                      <Image
                        src={division.heroImage}
                        alt={division.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/80 via-transparent to-transparent" />
                      <div
                        className={`absolute bottom-3 left-3 px-3 py-1 text-xs font-mono font-bold text-white rounded-full ${
                          isAgri
                            ? "bg-[#22C55E]"
                            : "bg-gradient-to-r from-[#0066FF] to-[#0099FF]"
                        }`}
                      >
                        DIV // {division.number}
                      </div>
                    </div>
                    <div className="p-5 space-y-2.5">
                      <h3 className="text-base font-bold text-[#081529] dark:text-white group-hover:text-[#0066FF] dark:group-hover:text-[#00D4FF] transition-colors">
                        {division.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                        {division.description}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {division.services.slice(0, 3).map((s) => (
                          <li
                            key={s.id}
                            className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-200"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                isAgri ? "bg-[#22C55E]" : "bg-[#0066FF] dark:bg-[#00D4FF]"
                              }`}
                            />
                            <span className="truncate">{s.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-slate-200/80 dark:border-[#0066FF]/25">
                    <Link
                      href={`/services/${division.slug}`}
                      className={`inline-flex items-center px-4 py-1.5 text-xs font-bold text-white rounded-full transition-all ${
                        isAgri
                          ? "bg-[#22C55E] hover:bg-emerald-600"
                          : "bg-gradient-to-r from-[#0066FF] to-[#00A3FF] hover:from-[#0052CC] hover:to-[#0088FF]"
                      }`}
                    >
                      <span>Explore Division</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
        </ManualCarousel>
      </section>

      {/* =========================================================================
          7. VISION & MISSION
      ========================================================================= */}
      <section className="py-16 bg-white dark:bg-[#061021] border-t border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="hover-glow-blue bg-gradient-to-br from-[#081529] to-[#0A2D66] text-white border border-[#0066FF]/40 p-8 rounded-2xl shadow-lg space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-[#00D4FF]">
                <Target className="w-4 h-4" />
                <span>Our Vision</span>
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                &ldquo;{COMPANY_INFO.vision}&rdquo;
              </p>
            </div>

            <div className="hover-glow-blue bg-gradient-to-br from-[#081529] to-[#0A2D66] text-white border border-[#0066FF]/40 p-8 rounded-2xl shadow-lg space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-[#00D4FF]">
                <Compass className="w-4 h-4" />
                <span>Our Mission</span>
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                &ldquo;{COMPANY_INFO.mission}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. CALL TO ACTION BAR
      ========================================================================= */}
      <section className="py-16 bg-gradient-to-r from-[#081529] via-[#0A2D66] to-[#081529] text-white border-t border-[#00D4FF]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#00D4FF]">
              INITIATE COLLABORATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Have an Engineering Challenge?
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              Let&apos;s discuss how our engineering and technology capabilities can help develop the
              right solution for your application.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] hover:from-[#0052CC] hover:to-[#0077CC] rounded-full transition-all shadow-[0_0_25px_rgba(0,102,255,0.5)]"
            >
              <span>Discuss Your Requirement</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white border border-[#00D4FF]/60 hover:bg-white/10 rounded-full transition-all"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
