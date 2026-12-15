"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import DivisionsSection from "@/components/DivisionsSection/DivisionsSection";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-gray-900 font-sans">
      {/* 1. First-Load Hero Section */}
      <main className="max-w-7xl mx-auto px-8 min-h-[calc(100vh-73px)] flex items-center py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Left Column (Text, Buttons & Quick Filters) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200/80 rounded-full px-3.5 py-1.5 shadow-2xs mb-6">
              <span className="w-2 h-2 rounded-full bg-[#1D63DC]" />
              <span className="text-xs font-semibold text-gray-700 tracking-tight">
                3 Divisions · 6 Specialized B2B Practices
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0F172A] tracking-tight leading-[1.12] mb-6">
              Six specialized divisions. <br className="hidden sm:block" />
              One accountable partner.
            </h1>

            {/* Subtitle / Description */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mb-8">
              Meridian Group unites enterprise software engineering, commercial
              construction, and corporate immigration compliance under a single
              governance standard. Select your division below to connect
              directly with a practice lead.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#divisions"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-900 font-semibold text-sm px-6 py-3.5 rounded-lg border border-gray-200 shadow-2xs transition cursor-pointer"
              >
                <span>Explore Divisions</span>
                <span className="text-gray-500">↓</span>
              </a>
              <Link
                href="/consultation"
                className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3.5 rounded-lg shadow-sm transition cursor-pointer"
              >
                <span>Request Consultation</span>
                <span>→</span>
              </Link>
            </div>

            {/* Quick-Filter By Division */}
            <div className="w-full pt-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3">
                QUICK-FILTER BY DIVISION
              </p>
            </div>
          </motion.div>

          {/* Right Column (Image + Enterprise Dispatch Card) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <div className="bg-white rounded-2xl p-3.5 shadow-lg shadow-gray-200/60 border border-gray-100">
              {/* Building Image */}
              <div className="overflow-hidden rounded-xl aspect-4/3 bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
                  alt="Corporate Glass Building at Dusk"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bottom Info Box */}
              <div className="px-2 pt-4 pb-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D63DC]">
                    ENTERPRISE DISPATCH
                  </span>
                  <span className="text-xs font-semibold text-gray-400">
                    SLA less than 24h
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Direct intake routing to senior directors across Software,
                  Construction, and Corporate Immigration.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* 2. Scroll-Triggered Divisions Section */}
      <RevealOnScroll>
        <DivisionsSection />
      </RevealOnScroll>
    </div>
  );
}
