"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight, Home, Sun, Moon } from "lucide-react";
import { DIVISIONS } from "@/data/companyData";
import { useTheme } from "@/components/common/ThemeProvider";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/", icon: <Home className="w-3.5 h-3.5 mr-1.5" /> },
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services", hasDropdown: true },
    { name: "Our Products", href: "/products" },
    { name: "Projects", href: "/projects" },
    { name: "Industries", href: "/#industries" },
    { name: "Contact Us", href: "/contact" },
  ];

  const isCurrent = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-[#081529]/95 backdrop-blur-md shadow-lg border-b border-slate-200 dark:border-[#00D4FF]/20"
          : "bg-white/90 dark:bg-gradient-to-r dark:from-[#081529] dark:via-[#0A2D66] dark:to-[#081529] backdrop-blur-sm border-b border-slate-200 dark:border-[#0066FF]/30"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-20 gap-2 sm:gap-3">
          {/* Left: Official Logo Emblem + Company Name */}
          <Link href="/" className="flex min-w-0 items-center space-x-2 sm:space-x-3 group">
            <div className="relative h-10 w-10 sm:h-14 sm:w-14 flex-shrink-0 rounded-lg bg-[#081529] p-1 border border-[#0066FF]/40 dark:border-[#00D4FF]/40 shadow-sm">
              <Image
                src="/logo-emblem.png"
                alt="Wave Electroling Emblem"
                fill
                priority
                className="object-contain p-0.5"
              />
            </div>
            <div className="min-w-0">
              <span className="block text-xs sm:text-lg font-extrabold tracking-normal sm:tracking-wide text-[#081529] dark:text-white border-b border-[#0066FF]/50 dark:border-[#00D4FF]/60 pb-0.5 leading-tight">
                WAVE ELECTROLING PVT.LTD.
              </span>
              <span className="hidden sm:block text-[11px] italic text-slate-600 dark:text-slate-300 tracking-wide pt-0.5">
                Engineering the Future Through Innovation
              </span>
            </div>
          </Link>

          {/* Center-Right: Blue Gradient Navigation Bar */}
          <nav className="hidden xl:flex items-center bg-[#F5F7FA] dark:bg-[#0A2D66]/80 border border-slate-200 dark:border-[#0066FF]/40 rounded-lg px-2 py-1.5 space-x-1 shadow-inner glass-panel">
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
                      className={`flex items-center px-3 py-2 text-xs font-semibold transition-all rounded-md ${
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
                        <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#0066FF] dark:text-[#00D4FF] border-b border-slate-200 dark:border-[#0A2D66] mb-1">
                          Engineering Divisions
                        </div>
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
                  className={`flex items-center px-3 py-2 text-xs font-semibold transition-all rounded-md ${
                    isCurrent(link.href)
                      ? "bg-gradient-to-r from-[#0066FF] to-[#0099FF] text-white shadow-[0_0_15px_rgba(0,102,255,0.45)]"
                      : "text-[#081529] dark:text-slate-200 hover:text-[#0066FF] dark:hover:text-white hover:bg-white dark:hover:bg-[#0066FF]/20"
                  }`}
                >
                  {link.icon}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Theme Toggle + Get Quote CTA */}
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
              className="inline-flex items-center px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-[#0066FF] to-[#00A3FF] hover:from-[#0052CC] hover:to-[#0088FF] rounded-full shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all group"
            >
              <span>Get Quote</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile / Tablet Actions */}
          <div className="flex xl:hidden shrink-0 items-center space-x-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light and Dark Mode"
              className="p-2 rounded-full bg-[#F5F7FA] dark:bg-[#0A2D66] border border-slate-200 dark:border-[#00D4FF]/40 text-[#081529] dark:text-[#00D4FF]"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#0066FF] to-[#00A3FF] rounded-full"
            >
              Get Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-[#081529] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#0A2D66]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white dark:bg-[#081529] border-t border-slate-200 dark:border-[#0A2D66] px-4 py-4 space-y-1.5 shadow-xl">
          {navLinks.map((link) => (
            <div key={link.name}>
              <Link
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-semibold ${
                  isCurrent(link.href)
                    ? "bg-[#0066FF] text-white"
                    : "text-[#081529] dark:text-slate-200 hover:bg-[#F5F7FA] dark:hover:bg-[#0A2D66]"
                }`}
              >
                {link.name}
              </Link>
              {link.hasDropdown && (
                <div className="pl-4 py-1 space-y-1">
                  {DIVISIONS.map((div) => (
                    <Link
                      key={div.id}
                      href={`/services/${div.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-[#0066FF] dark:hover:text-[#00D4FF] rounded"
                    >
                      <span className="font-mono font-bold mr-2">{div.number}</span>
                      {div.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
