"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Mail, MapPin, Sun, Moon, ArrowRight } from "lucide-react";
import { COMPANY_INFO, DIVISIONS } from "@/data/companyData";
import { useTheme } from "@/components/common/ThemeProvider";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Our Products", href: "/products" },
    { name: "Projects", href: "/projects" },
    { name: "Industries", href: "/industries" },
    { name: "Contact Us", href: "/contact" },
  ];

  const isCurrent = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Corporate Info Bar */}
      <div className="bg-[#081529] text-white text-xs py-2 border-b border-[#0066FF]/30 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-2 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-[#00D4FF]" />
              <span>Jalochi, Baramati, Pune – 413102, Maharashtra, India</span>
            </span>
            <span className="text-[#00D4FF]/40">|</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center space-x-2 text-slate-200 hover:text-[#00D4FF] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#00D4FF]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
          <div className="text-[11px] font-mono tracking-wider uppercase text-[#00D4FF]">
            Innovative Engineering | Intelligent Automation | Advanced Technology
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white/95 dark:bg-[#081529]/95 backdrop-blur-md shadow-lg border-slate-200 dark:border-[#00D4FF]/25"
            : "bg-white/95 dark:bg-gradient-to-r dark:from-[#081529] dark:via-[#0A2D66] dark:to-[#081529] backdrop-blur-sm border-slate-200 dark:border-[#0066FF]/35"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex min-w-0 items-center space-x-2 sm:space-x-3 group">
              <div className="relative h-12 w-12 rounded-xl bg-[#081529] p-1 border border-[#0066FF]/40 dark:border-[#00D4FF]/50 shadow-sm flex-shrink-0">
                <Image
                  src="/logo-emblem.png"
                  alt="WAVE ELECTROLING PVT. LTD."
                  fill
                  priority
                  className="object-contain p-0.5"
                />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="text-sm sm:text-lg font-extrabold tracking-tight text-[#081529] dark:text-white leading-none whitespace-nowrap">
                  WAVE ELECTROLING
                </span>
                <span className="text-[8px] sm:text-[10px] font-semibold tracking-[0.1em] sm:tracking-[0.18em] text-[#0066FF] dark:text-[#00D4FF] uppercase mt-1">
                  PVT. LTD. • ENGINEERING SOLUTIONS
                </span>
              </div>
            </Link>

            {/* Desktop Menu (Blue Gradient Glass Nav Bar) */}
            <nav className="hidden xl:flex items-center bg-[#F5F7FA] dark:bg-[#0A2D66]/80 border border-slate-200 dark:border-[#0066FF]/40 rounded-xl px-2 py-1.5 space-x-1 shadow-inner glass-panel">
              {navLinks.map((link) => {
                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.name}
                      className="relative"
                      onMouseEnter={() => setServicesDropdownOpen(true)}
                      onMouseLeave={() => setServicesDropdownOpen(false)}
                    >
                      <Link
                        href={link.href}
                        className={`flex items-center px-3 py-2 text-xs font-semibold transition-all rounded-lg ${
                          isCurrent(link.href)
                            ? "bg-gradient-to-r from-[#0066FF] to-[#0099FF] text-white shadow-[0_0_15px_rgba(0,102,255,0.45)]"
                            : "text-[#081529] dark:text-slate-200 hover:text-[#0066FF] dark:hover:text-white hover:bg-white dark:hover:bg-[#0066FF]/20"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className="w-3.5 h-3.5 ml-1 text-[#0066FF] dark:text-[#00D4FF]" />
                      </Link>

                      {servicesDropdownOpen && (
                        <div className="absolute left-0 mt-2 w-80 bg-white dark:bg-[#081529] border border-slate-200 dark:border-[#0066FF]/50 shadow-2xl rounded-xl p-2.5 grid gap-1">
                          {DIVISIONS.map((division) => (
                            <Link
                              key={division.id}
                              href={`/services/${division.slug}`}
                              className="flex items-start space-x-2.5 p-2 rounded-lg hover:bg-[#F5F7FA] dark:hover:bg-[#0A2D66]/70 transition-colors"
                            >
                              <span
                                className={`font-mono text-xs font-bold mt-0.5 ${
                                  division.slug.includes("agriculture")
                                    ? "text-[#22C55E]"
                                    : "text-[#0066FF] dark:text-[#00D4FF]"
                                }`}
                              >
                                {division.number}
                              </span>
                              <div>
                                <div className="text-xs font-semibold text-[#081529] dark:text-white">
                                  {division.title}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                                  {division.tagline}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-2 text-xs font-semibold transition-all rounded-lg ${
                      isCurrent(link.href)
                        ? "bg-gradient-to-r from-[#0066FF] to-[#0099FF] text-white shadow-[0_0_15px_rgba(0,102,255,0.45)]"
                        : "text-[#081529] dark:text-slate-200 hover:text-[#0066FF] dark:hover:text-white hover:bg-white dark:hover:bg-[#0066FF]/20"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions: Theme Toggle + Enquire Pill Button */}
            <div className="hidden xl:flex items-center space-x-3 flex-shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle Light and Dark Mode"
                title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                className="p-2.5 rounded-full bg-[#F5F7FA] dark:bg-[#0A2D66] border border-slate-200 dark:border-[#00D4FF]/40 text-[#081529] dark:text-[#00D4FF] hover:border-[#0066FF] transition-all shadow-sm"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#0066FF] to-[#00A3FF] hover:from-[#0052CC] hover:to-[#0088FF] rounded-full shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all group"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex xl:hidden items-center space-x-2 flex-shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle Light and Dark Mode"
                className="p-2 rounded-full bg-[#F5F7FA] dark:bg-[#0A2D66] border border-slate-200 dark:border-[#00D4FF]/40 text-[#081529] dark:text-[#00D4FF]"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-[#081529] dark:text-white hover:bg-[#F5F7FA] dark:hover:bg-[#0A2D66]"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white dark:bg-[#081529] border-b border-slate-200 dark:border-[#0A2D66] py-4 space-y-1 shadow-xl">
          {navLinks.map((link) => (
            <div key={link.name}>
              <Link
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className={`flex w-full items-center border-l-4 px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:border-[#0066FF] dark:focus-visible:border-[#00D4FF] ${
                  isCurrent(link.href)
                    ? "border-[#00D4FF] bg-gradient-to-r from-[#0066FF] to-[#0099FF] text-white"
                    : "border-transparent text-[#081529] hover:border-[#0066FF]/60 hover:bg-[#F5F7FA] dark:text-slate-200 dark:hover:border-[#00D4FF]/60 dark:hover:bg-[#0A2D66]"
                }`}
              >
                {link.name}
              </Link>
              {link.hasDropdown && (
                <div className="py-1 space-y-1">
                  {DIVISIONS.map((div) => (
                    <Link
                      key={div.id}
                      href={`/services/${div.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={pathname.startsWith(`/services/${div.slug}`) ? "page" : undefined}
                      className={`flex w-full items-center border-l-4 py-1.5 pl-10 pr-4 text-xs transition-colors focus-visible:outline-none focus-visible:border-[#0066FF] dark:focus-visible:border-[#00D4FF] ${
                        pathname.startsWith(`/services/${div.slug}`)
                          ? "border-[#0066FF] bg-[#0066FF]/10 text-[#0066FF] dark:border-[#00D4FF] dark:bg-[#0066FF]/20 dark:text-[#00D4FF]"
                          : "border-transparent text-slate-600 hover:border-[#0066FF]/50 hover:bg-[#F5F7FA] dark:text-slate-300 dark:hover:border-[#00D4FF]/50 dark:hover:bg-[#0A2D66]"
                      }`}
                    >
                      {div.number}. {div.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="px-4 pt-2">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-3 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#0066FF] to-[#00A3FF] rounded-full"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
