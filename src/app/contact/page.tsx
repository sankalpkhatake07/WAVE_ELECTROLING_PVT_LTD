"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle, MessageSquare } from "lucide-react";
import { COMPANY_INFO, DIVISIONS } from "@/data/companyData";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phoneNumber: "",
    serviceInterestedIn: "Machine Vision & Image Processing",
    projectRequirements: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setFormData({
          fullName: "",
          companyName: "",
          email: "",
          phoneNumber: "",
          serviceInterestedIn: "Machine Vision & Image Processing",
          projectRequirements: "",
        });
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Failed to submit enquiry. Please verify details.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage("Network error occurred. Please contact us directly via email.");
    }
  };

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#081529] min-h-screen text-[#081529] dark:text-[#081529] dark:text-white transition-colors duration-300">
      {/* Header */}
      <section className="py-20 bg-white dark:bg-[#0A2D66]/45 glass-panel border-b border-slate-200 dark:border-[#0066FF]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#0066FF] dark:text-[#00D4FF] uppercase tracking-wider">
              <span>Initiate Direct Technical Communication</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#081529] dark:text-white">
              Contact Our Engineering Team
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Have an industrial automation requirement, machine vision challenge, or agricultural
              machinery project? Connect with our development engineers in Baramati, Maharashtra.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Form & Contact Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#081529] dark:text-white">Corporate Headquarters</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  Wave Electroling Pvt. Ltd. operates from Baramati, Pune district, serving
                  automotive, manufacturing, and agricultural clients across India.
                </p>
              </div>

              {/* Company Details Box */}
              <div className="bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 p-6 rounded-2xl space-y-6">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#0066FF] dark:text-[#00D4FF] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Official Registered Address
                    </h4>
                    <p className="text-sm text-slate-700 dark:text-slate-200 mt-1 leading-relaxed">
                      {COMPANY_INFO.address.line1},<br />
                      {COMPANY_INFO.address.line2},<br />
                      {COMPANY_INFO.address.city} – {COMPANY_INFO.address.pincode},<br />
                      {COMPANY_INFO.address.state}, {COMPANY_INFO.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 pt-4 border-t border-slate-200 dark:border-[#0066FF]/40">
                  <Mail className="w-5 h-5 text-[#0066FF] dark:text-[#00D4FF] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Official Email
                    </h4>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm text-slate-700 dark:text-slate-200 hover:text-[#081529] dark:text-white transition-colors block mt-1 break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* WhatsApp Enquiry Button */}
                <div className="pt-4 border-t border-slate-200 dark:border-[#0066FF]/40">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20Wave%20Electroling,%20I%20am%20interested%20in%20discussing%20an%20engineering%20project.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center px-4 py-3 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 dark:text-emerald-300 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/60 dark:border-emerald-700 rounded-full transition-all"
                  >
                    <MessageSquare className="w-4 h-4 mr-2 text-emerald-600 dark:text-emerald-400" />
                    <span>Enquire via WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Embedded Google Maps Container */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Location Map: Baramati, Maharashtra
                </div>
                <div className="w-full h-64 rounded-2xl overflow-hidden border border-slate-200 dark:border-[#0066FF]/40 bg-zinc-900">
                  <iframe
                    title="Wave Electroling Location Baramati"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60645.03541460677!2d74.54228026135695!3d18.156525049363198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc37452d3a37213%3A0x6b840ebdaee43d3b!2sBaramati%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 bg-white dark:bg-[#0A2D66]/45 glass-panel border border-slate-200 dark:border-[#0066FF]/40 p-8 sm:p-10 rounded-2xl">
              <h3 className="text-2xl font-bold text-[#081529] dark:text-white mb-2">Project Enquiry Form</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-8">
                Submit your engineering specifications. Our technical engineering division will respond within 24 business hours.
              </p>

              {status === "success" && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-700/60 text-emerald-300 text-sm flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-400" />
                  <div>
                    <div className="font-semibold">Enquiry Transmitted Successfully!</div>
                    <div className="text-xs text-emerald-400/90 mt-1">
                      Thank you. Our engineering team has received your project details and will review your technical requirements.
                    </div>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="mb-6 p-4 rounded-2xl bg-rose-950/40 border border-rose-800 text-rose-300 text-sm flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-rose-400" />
                  <div>
                    <div className="font-semibold">Submission Issue</div>
                    <div className="text-xs text-rose-400/90 mt-1">{errorMessage}</div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Rajesh Patil"
                      className="w-full bg-[#F5F7FA] dark:bg-[#081529]/80 border border-slate-300 dark:border-[#0066FF]/40 focus:border-[#0066FF] dark:focus:border-[#00D4FF] rounded-xl px-3.5 py-2.5 text-sm text-[#081529] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Precision Auto Components Ltd."
                      className="w-full bg-[#F5F7FA] dark:bg-[#081529]/80 border border-slate-300 dark:border-[#0066FF]/40 focus:border-[#0066FF] dark:focus:border-[#00D4FF] rounded-xl px-3.5 py-2.5 text-sm text-[#081529] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                      Official Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full bg-[#F5F7FA] dark:bg-[#081529]/80 border border-slate-300 dark:border-[#0066FF]/40 focus:border-[#0066FF] dark:focus:border-[#00D4FF] rounded-xl px-3.5 py-2.5 text-sm text-[#081529] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      required
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#F5F7FA] dark:bg-[#081529]/80 border border-slate-300 dark:border-[#0066FF]/40 focus:border-[#0066FF] dark:focus:border-[#00D4FF] rounded-xl px-3.5 py-2.5 text-sm text-[#081529] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                    Service / Solution Interested In *
                  </label>
                  <select
                    name="serviceInterestedIn"
                    value={formData.serviceInterestedIn}
                    onChange={handleChange}
                    className="w-full bg-[#F5F7FA] dark:bg-[#081529] border border-slate-300 dark:border-[#0066FF]/40 focus:border-[#0066FF] dark:focus:border-[#00D4FF] rounded-xl px-3.5 py-2.5 text-sm text-[#081529] dark:text-white focus:outline-none transition-colors"
                  >
                    {DIVISIONS.map((d) => (
                      <option
                        key={d.id}
                        value={d.title}
                        className="bg-white text-[#081529] dark:bg-[#081529] dark:text-white"
                      >
                        {d.number} - {d.title}
                      </option>
                    ))}
                    <option
                      value="Sugarcane Bud Detection & Cutting Machine"
                      className="bg-white text-[#081529] dark:bg-[#081529] dark:text-white"
                    >
                      Sugarcane Bud Detection & Cutting Machine
                    </option>
                    <option
                      value="Drip Irrigation Inspection Systems (Flat/Round)"
                      className="bg-white text-[#081529] dark:bg-[#081529] dark:text-white"
                    >
                      Drip Irrigation Inspection Systems (Flat/Round)
                    </option>
                    <option
                      value="Automotive OCR / Wiring Harness Inspection"
                      className="bg-white text-[#081529] dark:bg-[#081529] dark:text-white"
                    >
                      Automotive OCR / Wiring Harness Inspection
                    </option>
                    <option
                      value="Other Custom Engineering Requirement"
                      className="bg-white text-[#081529] dark:bg-[#081529] dark:text-white"
                    >
                      Other Custom Engineering Requirement
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                    Project Requirements & Technical Notes *
                  </label>
                  <textarea
                    name="projectRequirements"
                    required
                    rows={4}
                    value={formData.projectRequirements}
                    onChange={handleChange}
                    placeholder="Describe your cycle time requirements, part material, inspection criteria, line speed, or machine specifications..."
                    className="w-full bg-[#F5F7FA] dark:bg-[#081529]/80 border border-slate-300 dark:border-[#0066FF]/40 focus:border-[#0066FF] dark:focus:border-[#00D4FF] rounded-xl px-3.5 py-2.5 text-sm text-[#081529] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full inline-flex items-center justify-center px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#081529] dark:text-white bg-gradient-to-r from-[#0066FF] to-[#0099FF] !text-white rounded-full hover:bg-[#0052CC] disabled:bg-zinc-700 rounded-2xl transition-all shadow-md group"
                  >
                    <span>{status === "submitting" ? "Transmitting..." : "Send Enquiry"}</span>
                    <Send className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
