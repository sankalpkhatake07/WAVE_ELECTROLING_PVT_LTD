import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, ArrowUpRight, Cpu } from "lucide-react";
import { COMPANY_INFO, DIVISIONS } from "@/data/companyData";

export default function Footer() {
  return (
    <footer className="bg-[#081529] border-t border-[#0A2D66] text-slate-300">
      {/* Pre-Footer Strip */}
      <div className="border-b border-[#0A2D66] bg-[#0A2D66]/35 py-5">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Cpu className="w-5 h-5 text-[#00D4FF]" />
            <span className="text-xs sm:text-sm font-medium text-white">
              Machine Vision • Robotics • Electronics • Automotive Inspection • Agricultural Technology
            </span>
          </div>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#00D4FF]">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
            <span>BARAMATI, PUNE, MAHARASHTRA, INDIA</span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Company Bio with Official Logo */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-block">
              <div className="bg-black/70 border border-[#0066FF]/40 rounded-xl p-2.5 w-64 shadow-lg">
                <Image
                  src="/logo.png"
                  alt="WAVE ELECTROLING PVT. LTD."
                  width={260}
                  height={120}
                  className="object-contain w-auto h-20 mx-auto"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Wave Electroling Pvt. Ltd. develops customized engineering and technology solutions
              across machine vision, robotics, automation, electronics and agricultural technology.
            </p>
            <div className="text-xs font-mono text-[#00D4FF]">
              From Intelligent Vision to Industrial Automation
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#00D4FF] font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Products & Solutions</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Divisions */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#00D4FF] font-semibold">
              Services
            </h4>
            <ul className="space-y-2 text-sm">
              {DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link
                    href={`/services/${div.slug}`}
                    className="hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span className="truncate">{div.title}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#00D4FF] opacity-0 group-hover:opacity-100 transition-opacity ml-1 flex-shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#00D4FF] font-semibold">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#00D4FF] flex-shrink-0 mt-1" />
                <span className="leading-snug">
                  {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.line2}, {COMPANY_INFO.address.city} – {COMPANY_INFO.address.pincode}, {COMPANY_INFO.address.state}, {COMPANY_INFO.address.country}
                </span>
              </div>
              <div className="flex items-center space-x-2.5 pt-1">
                <Mail className="w-4 h-4 text-[#00D4FF] flex-shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors break-all text-xs"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center text-xs font-bold text-white bg-gradient-to-r from-[#0066FF] to-[#00A3FF] hover:from-[#0052CC] hover:to-[#0088FF] px-4 py-2.5 rounded-full shadow-[0_0_18px_rgba(0,102,255,0.4)] transition-all"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-[#0A2D66] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>© {COMPANY_INFO.year} {COMPANY_INFO.name}. All Rights Reserved.</div>
          <div>Baramati • Pune • Maharashtra • India</div>
        </div>
      </div>
    </footer>
  );
}
