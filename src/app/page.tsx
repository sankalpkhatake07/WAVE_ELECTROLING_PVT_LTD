import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Settings,
  ShieldCheck,
  Handshake,
  Eye,
  Cpu,
  Award,
} from "lucide-react";
import {
  COMPANY_INFO,
  DIVISIONS,
  FEATURED_PRODUCTS,
  INDUSTRIES,
  DIFFERENTIATORS,
  DEVELOPMENT_PROCESS,
  PROJECTS_DATA,
} from "@/data/companyData";
import WatchVideoButton from "@/components/home/WatchVideoButton";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F5F7FA] text-[#081529] dark:bg-[#081529] dark:text-white transition-colors duration-300">
      {/* =========================================================================
          1. HERO SECTION (Full-width background, 70% dark blue overlay, cyan keywords)
      ========================================================================= */}
      <section className="relative overflow-hidden bg-[#081529] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop"
            alt="Industrial Robotic Arm and Automated Inspection"
            fill
            priority
            className="object-cover object-center"
          />
          {/* 70% Dark Blue Overlay + Circuit Pattern */}
          <div className="absolute inset-0 bg-[#081529]/75 dark:bg-[#081529]/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081529] via-[#0A2D66]/70 to-transparent" />
          <div className="absolute inset-0 circuit-bg" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-base sm:text-xl font-bold tracking-wider text-[#00D4FF] uppercase">
                  WAVE ELECTROLING PVT. LTD.
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
                  Innovative Engineering <br />
                  <span>for a </span>
                  <span className="text-[#00D4FF] drop-shadow-[0_0_18px_rgba(0,212,255,0.45)]">
                    Smarter Tomorrow
                  </span>
                </h1>
              </div>

              <div className="w-full max-w-lg h-[2px] bg-gradient-to-r from-[#00D4FF] via-[#0066FF] to-transparent" />

              <div className="space-y-3">
                <p className="text-sm sm:text-base font-semibold text-white tracking-wide">
                  Machine Vision | Robotics | Electronics | Automation <br />
                  <span className="text-[#22C55E]">Agriculture Technology</span>
                </p>
                <p className="text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
                  Designing and developing advanced solutions for industrial and agricultural challenges.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] hover:from-[#0052CC] hover:to-[#0077CC] rounded-full shadow-[0_0_25px_rgba(0,102,255,0.5)] transition-all group"
                >
                  <span>Explore Our Solutions</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
                <WatchVideoButton />
              </div>
            </div>

            {/* Right: 3 Angled Glass Cards */}
            <div className="lg:col-span-5 flex flex-col space-y-3.5 items-end">
              {[
                {
                  title: "Machine Vision",
                  image:
                    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop",
                  href: "/services/machine-vision-image-processing",
                  isAgri: false,
                },
                {
                  title: "Agri Technology",
                  image:
                    "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=1600&auto=format&fit=crop",
                  href: "/services/agriculture-technology-products",
                  isAgri: true,
                },
                {
                  title: "Smart Agriculture",
                  image:
                    "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1600&auto=format&fit=crop",
                  href: "/products/flat-drip-inspection-system",
                  isAgri: true,
                },
              ].map((card, idx) => (
                <Link
                  key={idx}
                  href={card.href}
                  className={`group relative w-full sm:w-[92%] h-28 sm:h-32 overflow-hidden rounded-xl border-2 ${
                    card.isAgri
                      ? "border-[#22C55E]/70 shadow-[0_8px_25px_rgba(34,197,94,0.2)]"
                      : "border-[#00D4FF]/70 shadow-[0_8px_25px_rgba(0,102,255,0.25)]"
                  } transform -skew-x-6 hover:scale-[1.02] transition-all duration-300`}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover skew-x-6 scale-110 group-hover:scale-115 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/90 via-[#081529]/25 to-transparent" />
                  <div className="absolute bottom-2.5 right-4 skew-x-6">
                    <span
                      className={`text-sm sm:text-base font-bold text-white drop-shadow-md transition-colors ${
                        card.isAgri ? "group-hover:text-[#22C55E]" : "group-hover:text-[#00D4FF]"
                      }`}
                    >
                      {card.title}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. TRUST & VALUE STRIP (Light/Dark responsive glass bar)
      ========================================================================= */}
      <section className="bg-white dark:bg-[#0A2D66]/45 border-b border-slate-200 dark:border-[#0066FF]/30 py-5 shadow-sm relative z-20 glass-panel">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-x-0 lg:divide-x divide-slate-200 dark:divide-[#00D4FF]/20">
            {[
              { icon: <Lightbulb className="w-6 h-6 text-white" />, title: "Innovation Driven" },
              { icon: <Settings className="w-6 h-6 text-white" />, title: "Customized Solutions" },
              {
                icon: <ShieldCheck className="w-6 h-6 text-white" />,
                title: "High Quality & Reliability",
              },
              { icon: <Handshake className="w-6 h-6 text-white" />, title: "Customer First" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-center space-x-3.5 px-4 py-1">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0066FF] to-[#0A2D66] border border-[#00D4FF]/40 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(0,102,255,0.3)]">
                  {item.icon}
                </div>
                <span className="text-sm sm:text-base font-bold text-[#081529] dark:text-white leading-tight">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. OUR SERVICES (Dark Blue Cards with Electric Blue Glow Hover)
      ========================================================================= */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] dark:bg-[#081529] circuit-bg-light dark:circuit-bg transition-colors">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-2">
            <div className="flex items-center justify-center space-x-3">
              <span className="w-10 h-[2px] bg-[#0066FF] dark:bg-[#00D4FF] rounded-full"></span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529] dark:text-white">
                Our <span className="text-[#0066FF] dark:text-[#00D4FF]">Services</span>
              </h2>
              <span className="w-10 h-[2px] bg-[#0066FF] dark:bg-[#00D4FF] rounded-full"></span>
            </div>
            <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300">
              Comprehensive Engineering & Technology Solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {DIVISIONS.map((division) => {
              const isAgri = division.slug.includes("agriculture");
              return (
                <div
                  key={division.id}
                  className={`group rounded-2xl overflow-hidden flex flex-row min-h-[220px] transition-all duration-300 bg-[#0A2D66] border ${
                    isAgri
                      ? "border-[#22C55E]/50 hover:border-[#22C55E] hover:shadow-[0_0_28px_rgba(34,197,94,0.3)]"
                      : "border-[#0066FF]/40 hover:border-[#00D4FF] hover-glow-blue"
                  } shadow-lg`}
                >
                  {/* Left Photo */}
                  <div className="relative w-[38%] flex-shrink-0 overflow-hidden bg-[#081529]">
                    <Image
                      src={division.heroImage}
                      alt={division.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A2D66]/60" />
                  </div>

                  {/* Right Dark Blue Panel */}
                  <div className="w-[62%] p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br from-[#081529] via-[#0A2D66] to-[#0A2D66] text-white">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white leading-snug mb-2.5">
                        {division.number}. {division.title}
                      </h3>
                      <ul className="space-y-1 text-[11px] sm:text-xs text-slate-200">
                        {division.services.slice(0, 4).map((s) => (
                          <li key={s.id} className="flex items-start space-x-1.5">
                            <span
                              className={`font-bold leading-tight ${
                                isAgri ? "text-[#22C55E]" : "text-[#00D4FF]"
                              }`}
                            >
                              •
                            </span>
                            <span className="line-clamp-1">{s.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 flex justify-end">
                      <Link
                        href={`/services/${division.slug}`}
                        className={`inline-flex items-center px-3.5 py-1.5 text-[11px] font-bold text-white rounded-full shadow transition-all ${
                          isAgri
                            ? "bg-[#22C55E] hover:bg-emerald-600"
                            : "bg-gradient-to-r from-[#0066FF] to-[#00A3FF] hover:from-[#0052CC] hover:to-[#0088FF]"
                        }`}
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. ABOUT COMPANY STRIP (Light/Dark responsive)
      ========================================================================= */}
      <section className="relative bg-white dark:bg-[#0A2D66]/35 border-y border-slate-200 dark:border-[#0066FF]/30 overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#081529] dark:text-white">
                  About Wave Electroling Pvt. Ltd.
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  A leading engineering and technology solutions company, specializing in Machine
                  Vision, Robotics, Electronics and Agricultural Automation.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold text-white bg-[#0A2D66] hover:bg-[#0066FF] rounded-full flex-shrink-0 shadow transition-colors"
              >
                <span>Know More</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: <Cpu className="w-5 h-5 text-[#0066FF] dark:text-[#00D4FF]" />, label: "Custom Hardware" },
                { icon: <Eye className="w-5 h-5 text-[#0066FF] dark:text-[#00D4FF]" />, label: "Machine Vision" },
                { icon: <Lightbulb className="w-5 h-5 text-[#0066FF] dark:text-[#00D4FF]" />, label: "Innovation Focused" },
                { icon: <Award className="w-5 h-5 text-[#0066FF] dark:text-[#00D4FF]" />, label: "Quality Assured" },
              ].map((badge, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-lg bg-[#F5F7FA] dark:bg-[#081529] border border-slate-200 dark:border-[#0066FF]/40 flex items-center justify-center flex-shrink-0 shadow-sm">
                    {badge.icon}
                  </div>
                  <span className="text-xs font-bold text-[#081529] dark:text-white leading-tight">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="lg:col-span-3 bg-gradient-to-r from-[#0A2D66] to-[#081529] border border-[#00D4FF]/30 text-white p-5 rounded-xl shadow-lg text-center lg:text-right">
              <p className="text-sm sm:text-base font-medium italic">
                From Intelligent <span className="text-[#00D4FF] font-bold">Vision</span> <br />
                to <span className="text-[#00D4FF] font-bold">Industrial Automation</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. FEATURED PRODUCTS & ONLINE PRODUCT IMAGERY
      ========================================================================= */}
      <section className="py-20 bg-[#F5F7FA] dark:bg-[#081529] border-b border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-semibold mb-2">
                Specialized Systems
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529] dark:text-white">
                Featured Products & Engineering Solutions
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#0066FF] dark:text-[#00D4FF] hover:underline"
            >
              <span>View Full Product Catalogue</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {FEATURED_PRODUCTS.map((product) => {
              const isAgri = product.category.toLowerCase().includes("agricult");
              return (
                <div
                  key={product.id}
                  className={`bg-white dark:bg-[#0A2D66]/45 border ${
                    isAgri
                      ? "border-[#22C55E]/40 hover:border-[#22C55E]"
                      : "border-slate-200 dark:border-[#0066FF]/40 hover:border-[#00D4FF] hover-glow-blue"
                  } rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-md glass-panel`}
                >
                  <div>
                    <div className="relative h-52 w-full bg-[#081529]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                      <div
                        className={`absolute top-3 left-3 bg-[#081529]/85 backdrop-blur-sm border px-3 py-1 rounded-full text-[11px] font-mono ${
                          isAgri
                            ? "border-[#22C55E]/60 text-[#22C55E]"
                            : "border-[#00D4FF]/50 text-[#00D4FF]"
                        }`}
                      >
                        {product.category}
                      </div>
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-bold text-[#081529] dark:text-white leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                        {product.overview}
                      </p>
                      <ul className="space-y-1.5 pt-2">
                        {product.features.slice(0, 3).map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start space-x-2 text-xs text-slate-700 dark:text-slate-200"
                          >
                            <CheckCircle2
                              className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${
                                isAgri ? "text-[#22C55E]" : "text-[#0066FF] dark:text-[#00D4FF]"
                              }`}
                            />
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 pt-0 flex items-center justify-between gap-3">
                    <Link
                      href={`/products/${product.slug}`}
                      className={`flex-1 inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold text-white rounded-full transition-all ${
                        isAgri
                          ? "bg-[#22C55E] hover:bg-emerald-600"
                          : "bg-gradient-to-r from-[#0066FF] to-[#00A3FF] hover:from-[#0052CC] hover:to-[#0088FF] shadow-[0_0_15px_rgba(0,102,255,0.3)]"
                      }`}
                    >
                      <span>View Details</span>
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
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. MACHINE VISION SHOWCASE ("See Beyond the Surface")
      ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#061021] border-b border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-bold">
              <Eye className="w-4 h-4" />
              <span>Machine Vision Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529] dark:text-white">
              See Beyond the Surface
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Intelligent image processing and camera-based inspection systems help identify defects,
              verify components and improve manufacturing quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Industrial Camera Inspection",
                desc: "High-resolution GigE/USB3 cameras with calibrated optics capturing fine dimensional and visual variations.",
                tag: "OPTICAL ACQUISITION",
              },
              {
                title: "OCR Character Recognition",
                desc: "Optical character reading and verification for printed, stamped, dot-peen, and laser-marked serial codes.",
                tag: "TEXT & VIN VERIFICATION",
              },
              {
                title: "Barcode & QR Verification",
                desc: "High-speed scanning, decoding, and character-by-character traceability validation on production lines.",
                tag: "TRACEABILITY",
              },
              {
                title: "Surface Defect Detection",
                desc: "Automated visual identification of scratches, cracks, pits, and surface irregularities.",
                tag: "AI & ALGORITHMIC QA",
              },
              {
                title: "Missing Component Detection",
                desc: "Reliable presence and position verification for assemblies, fasteners, seals, and electronic parts.",
                tag: "ASSEMBLY CHECK",
              },
              {
                title: "Automatic OK / NG Classification",
                desc: "Real-time pass/fail decisions with buzzer alerts, email notifications, and automated ejection control.",
                tag: "ZERO-DEFECT CONTROL",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#F5F7FA] dark:bg-[#0A2D66]/45 border border-slate-200 dark:border-[#0066FF]/40 hover:border-[#0066FF] dark:hover:border-[#00D4FF] hover-glow-blue rounded-2xl p-6 transition-all glass-panel"
              >
                <div className="text-[11px] font-mono font-bold text-[#0066FF] dark:text-[#00D4FF] mb-2">
                  {item.tag}
                </div>
                <h3 className="text-lg font-bold text-[#081529] dark:text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. PROJECT SHOWCASE & INDUSTRIES SERVED
      ========================================================================= */}
      <section id="industries" className="py-20 bg-[#F5F7FA] dark:bg-[#081529] border-b border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Project Showcase Preview */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-semibold mb-2">
                  Project Showcase
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529] dark:text-white">
                  Engineered Deployments
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#0066FF] dark:text-[#00D4FF] hover:underline"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROJECTS_DATA.slice(0, 3).map((proj) => {
                const isAgri = proj.category.toLowerCase().includes("agricult");
                return (
                  <div
                    key={proj.id}
                    className="bg-white dark:bg-[#0A2D66]/45 border border-slate-200 dark:border-[#0066FF]/40 hover:border-[#0066FF] dark:hover:border-[#00D4FF] rounded-2xl overflow-hidden shadow-md transition-all"
                  >
                    <div className="relative h-44 w-full bg-[#081529]">
                      <Image src={proj.image} alt={proj.title} fill className="object-cover" />
                      <div
                        className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#081529]/85 border ${
                          isAgri
                            ? "border-[#22C55E]/60 text-[#22C55E]"
                            : "border-[#00D4FF]/50 text-[#00D4FF]"
                        }`}
                      >
                        {proj.category}
                      </div>
                    </div>
                    <div className="p-5 space-y-2">
                      <h3 className="text-base font-bold text-[#081529] dark:text-white">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                        {proj.solution}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Industries We Serve */}
          <div>
            <div className="mb-10">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-semibold mb-2">
                Sector Specialization
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529] dark:text-white">
                Industries We Serve
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {INDUSTRIES.map((ind, i) => {
                const isAgri =
                  ind.title.toLowerCase().includes("agricult") ||
                  ind.title.toLowerCase().includes("irrigation");
                return (
                  <div
                    key={i}
                    className={`group bg-white dark:bg-[#0A2D66]/45 border ${
                      isAgri
                        ? "border-[#22C55E]/40 hover:border-[#22C55E]"
                        : "border-slate-200 dark:border-[#0066FF]/40 hover:border-[#00D4FF]"
                    } rounded-2xl overflow-hidden flex flex-col justify-between transition-all shadow-sm`}
                  >
                    <div className="relative h-40 w-full">
                      <Image
                        src={ind.image}
                        alt={ind.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/80 via-transparent to-transparent" />
                    </div>
                    <div className="p-5 flex-1">
                      <h3
                        className={`text-base font-bold transition-colors ${
                          isAgri
                            ? "text-[#081529] dark:text-white group-hover:text-[#22C55E]"
                            : "text-[#081529] dark:text-white group-hover:text-[#0066FF] dark:group-hover:text-[#00D4FF]"
                        }`}
                      >
                        {ind.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                        {ind.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. WHY WAVE ELECTROLING + VISION & MISSION + 4-STAGE APPROACH + CTA
      ========================================================================= */}
      <section className="py-20 bg-white dark:bg-[#061021] border-b border-slate-200 dark:border-[#0A2D66]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="max-w-3xl mb-10">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-bold mb-2">
                Why Wave Electroling?
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529] dark:text-white">
                Practical Engineering. Purposeful Innovation.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
              {DIFFERENTIATORS.map((diff) => (
                <div
                  key={diff.number}
                  className="bg-[#F5F7FA] dark:bg-[#0A2D66]/45 border border-slate-200 dark:border-[#0066FF]/40 p-5 rounded-2xl hover:border-[#0066FF] dark:hover:border-[#00D4FF] transition-colors"
                >
                  <span className="font-mono text-xs font-bold text-[#0066FF] dark:text-[#00D4FF] block mb-2">
                    {diff.number}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#081529] dark:text-white">
                    {diff.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {diff.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-[#081529] to-[#0A2D66] text-white p-8 rounded-2xl shadow-lg border border-[#0066FF]/40 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#00D4FF] font-bold">
                Our Vision
              </div>
              <p className="text-base text-slate-100 leading-relaxed">&ldquo;{COMPANY_INFO.vision}&rdquo;</p>
            </div>
            <div className="bg-gradient-to-br from-[#081529] to-[#0A2D66] text-white p-8 rounded-2xl shadow-lg border border-[#0066FF]/40 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#00D4FF] font-bold">
                Our Mission
              </div>
              <p className="text-base text-slate-100 leading-relaxed">&ldquo;{COMPANY_INFO.mission}&rdquo;</p>
            </div>
          </div>

          {/* 4-Stage Engineering Process */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0066FF] dark:text-[#00D4FF] font-semibold">
                Engineering Approach
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#081529] dark:text-white">
                Four-Stage Development Process
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {DEVELOPMENT_PROCESS.map((stage) => (
                <div
                  key={stage.step}
                  className="bg-[#F5F7FA] dark:bg-[#0A2D66]/45 border border-slate-200 dark:border-[#0066FF]/40 p-6 rounded-2xl hover:border-[#0066FF] dark:hover:border-[#00D4FF] transition-colors"
                >
                  <div className="font-mono text-2xl font-extrabold text-[#0066FF] dark:text-[#00D4FF] mb-2">
                    {stage.step}
                  </div>
                  <h3 className="text-lg font-bold text-[#081529] dark:text-white">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="bg-gradient-to-r from-[#081529] via-[#0A2D66] to-[#081529] border border-[#00D4FF]/40 rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-[0_0_40px_rgba(0,102,255,0.25)]">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Have an Engineering Challenge?
            </h2>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
              Let&apos;s discuss how our engineering and technology capabilities can help develop the
              right solution for your application.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center px-7 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] hover:from-[#0052CC] hover:to-[#0077CC] rounded-full shadow-[0_0_20px_rgba(0,102,255,0.5)] transition-all"
              >
                <span>Discuss Your Requirement</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-7 py-3.5 text-sm font-bold text-white border border-[#00D4FF]/50 hover:bg-white/10 rounded-full transition-all"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
