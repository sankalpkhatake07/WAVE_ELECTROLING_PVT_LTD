import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, DIVISIONS } from "@/data/companyData";

export default function Footer() {
  return (
    <footer className="bg-[#191E34] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <div className="bg-black/80 border border-slate-700 rounded-sm p-2.5 w-60">
                <Image
                  src="/logo.png"
                  alt="WAVE ELECTROLING PVT. LTD."
                  width={240}
                  height={110}
                  className="object-contain w-auto h-16 mx-auto"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              Wave Electroling Pvt. Ltd. develops customized engineering and technology solutions
              across machine vision, robotics, automation, electronics and agricultural technology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-[#183883] pb-2 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Products & Solutions</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Technologies / Divisions */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-[#183883] pb-2 inline-block">
              Technologies
            </h4>
            <ul className="space-y-2 text-sm">
              {DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link
                    href={`/services/${div.slug}`}
                    className="hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span className="truncate">{div.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity ml-1 flex-shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-[#183883] pb-2 inline-block">
              Contact Us
            </h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-1" />
                <span className="leading-relaxed">
                  {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.line2}, {COMPANY_INFO.address.city} – {COMPANY_INFO.address.pincode}, {COMPANY_INFO.address.state}, {COMPANY_INFO.address.country}
                </span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors break-all text-xs"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#121628] border-t border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <div>© {COMPANY_INFO.year} {COMPANY_INFO.name}. All Rights Reserved.</div>
          <div>Baramati • Pune • Maharashtra • India</div>
        </div>
      </div>
    </footer>
  );
}
