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
      <div className="bg-[#183883] dark:bg-[#0B1736] text-white text-xs py-2 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-2 text-blue-100">
              <MapPin className="w-3.5 h-3.5 text-white" />
              <span>Jalochi, Baramati, Pune – 413102, Maharashtra, India</span>
            </span>
            <span className="text-blue-300/40">|</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center space-x-2 text-blue-100 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-white" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
          <div className="text-[11px] font-medium tracking-wider uppercase text-blue-100">
            Innovative Engineering | Intelligent Automation | Advanced Technology
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white/95 dark:bg-[#111936]/95 backdrop-blur-md shadow-md border-slate-200 dark:border-slate-800"
            : "bg-white dark:bg-[#111936] border-slate-200 dark:border-slate-800"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group flex-shrink-0">
              <div className="relative h-12 w-12 rounded bg-[#080808] p-1 border border-slate-200 dark:border-slate-700 flex-shrink-0">
                <Image
                  src="/logo-emblem.png"
                  alt="WAVE ELECTROLING PVT. LTD."
                  fill
                  priority
                  className="object-contain p-0.5"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#183883] dark:text-white leading-none">
                  WAVE ELECTROLING
                </span>
                <span className="text-[10px] font-semibold tracking-[0.18em] text-[#848484] dark:text-slate-400 uppercase mt-1">
                  PVT. LTD. • ENGINEERING SOLUTIONS
                </span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden xl:flex items-center space-x-1">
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
                        className={`flex items-center px-3 py-2 text-sm font-semibold transition-colors border-b-2 ${
                          isCurrent(link.href)
                            ? "text-[#183883] dark:text-blue-400 border-[#183883] dark:border-blue-400"
                            : "text-[#222222] dark:text-slate-200 border-transparent hover:text-[#183883] dark:hover:text-blue-400"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className="w-4 h-4 ml-1" />
                      </Link>

                      {servicesDropdownOpen && (
                        <div className="absolute left-0 mt-0 w-80 bg-white dark:bg-[#191E34] border border-slate-200 dark:border-slate-700 shadow-xl rounded-sm p-2 grid gap-0.5">
                          {DIVISIONS.map((division) => (
                            <Link
                              key={division.id}
                              href={`/services/${division.slug}`}
                              className="flex items-start space-x-2.5 p-2.5 hover:bg-[#F2F3F5] dark:hover:bg-[#183883]/40 transition-colors border-b border-slate-100 dark:border-slate-800 last:border-b-0"
                            >
                              <span className="font-mono text-xs font-bold text-[#183883] dark:text-blue-400 mt-0.5">
                                {division.number}
                              </span>
                              <div>
                                <div className="text-xs font-bold text-[#222222] dark:text-white">
                                  {division.title}
                                </div>
                                <div className="text-[11px] text-[#848484] dark:text-slate-400 line-clamp-1">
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
                    className={`px-3 py-2 text-sm font-semibold transition-colors border-b-2 ${
                      isCurrent(link.href)
                        ? "text-[#183883] dark:text-blue-400 border-[#183883] dark:border-blue-400"
                        : "text-[#222222] dark:text-slate-200 border-transparent hover:text-[#183883] dark:hover:text-blue-400"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions: Theme Toggle + Enquire Button */}
            <div className="hidden xl:flex items-center space-x-3 flex-shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle Light and Dark Mode"
                title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                className="p-2.5 rounded-sm bg-[#F2F3F5] dark:bg-[#191E34] border border-slate-200 dark:border-slate-700 text-[#183883] dark:text-blue-400 hover:border-[#183883] transition-colors"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#183883] hover:bg-[#122b66] dark:bg-blue-600 dark:hover:bg-blue-700 rounded-sm transition-colors shadow-sm"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex xl:hidden items-center space-x-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle Light and Dark Mode"
                className="p-2 rounded-sm bg-[#F2F3F5] dark:bg-[#191E34] border border-slate-200 dark:border-slate-700 text-[#183883] dark:text-blue-400"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-sm text-[#222222] dark:text-white hover:bg-[#F2F3F5] dark:hover:bg-[#191E34]"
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
        <div className="xl:hidden bg-white dark:bg-[#191E34] border-b border-slate-200 dark:border-slate-800 px-4 py-4 space-y-1 shadow-xl">
          {navLinks.map((link) => (
            <div key={link.name}>
              <Link
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-sm text-sm font-semibold ${
                  isCurrent(link.href)
                    ? "bg-[#183883] text-white"
                    : "text-[#222222] dark:text-slate-200 hover:bg-[#F2F3F5] dark:hover:bg-[#111936]"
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
                      className="block px-3 py-1.5 text-xs text-[#848484] dark:text-slate-300 hover:text-[#183883]"
                    >
                      {div.number}. {div.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#183883] rounded-sm"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
