"use client";

import React, { useState } from "react";
import { Play, X, Cpu, Eye, Bot, Sprout } from "lucide-react";
import Link from "next/link";

export default function WatchVideoButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#061834]/80 hover:bg-[#0b2754] border border-cyan-400/50 rounded-full transition-all group backdrop-blur-sm"
      >
        <span className="w-6 h-6 rounded-full border border-white/80 flex items-center justify-center mr-2.5 group-hover:border-cyan-300">
          <Play className="w-3 h-3 fill-white text-white ml-0.5" />
        </span>
        <span>Watch Video</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#04142E] border border-[#185296] rounded-xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative space-y-5">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white rounded-full hover:bg-white/10"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Wave Electroling Pvt. Ltd. — Engineering Capabilities Overview
              </div>
              <h3 className="text-2xl font-bold text-white">
                From Intelligent Vision to Industrial Automation
              </h3>
            </div>

            <div className="bg-[#020B1C] border border-[#11396e] rounded-lg p-6 space-y-4">
              <p className="text-sm text-zinc-300 leading-relaxed">
                Explore how our Baramati-based engineering team designs and builds turnkey systems across four core pillars:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-start space-x-2.5 p-3 rounded bg-[#061E42] border border-[#154580]">
                  <Eye className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Machine Vision & OCR</div>
                    <div className="text-zinc-300 mt-0.5">Real-time camera inspection, chassis VIN OCR & OK/NG sorting.</div>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 p-3 rounded bg-[#061E42] border border-[#154580]">
                  <Bot className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Robotics & Automation</div>
                    <div className="text-zinc-300 mt-0.5">Vision-guided robotic arms & high-speed pick-and-place cells.</div>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 p-3 rounded bg-[#061E42] border border-[#154580]">
                  <Cpu className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">PCB & Embedded Systems</div>
                    <div className="text-zinc-300 mt-0.5">Custom hardware design, assembly & industrial firmware.</div>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 p-3 rounded bg-[#061E42] border border-[#154580]">
                  <Sprout className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Agri & Drip Inspection</div>
                    <div className="text-zinc-300 mt-0.5">Sugarcane bud cutting machines & inline drip pipe inspection.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3">
              <Link
                href="/projects"
                onClick={() => setOpen(false)}
                className="px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-[#0084FF] to-[#0066CC] rounded-full"
              >
                View Engineering Projects
              </Link>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="px-5 py-2.5 text-xs font-bold text-cyan-300 border border-cyan-500/40 rounded-full hover:bg-cyan-500/10"
              >
                Request Live Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
