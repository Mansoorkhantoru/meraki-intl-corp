import React from "react";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

const PILLARS = [
  {
    number: "01",
    title: "Multi-Division Execution",
    description:
      "Transportation, residential & commercial construction, software engineering, digital marketing, e-commerce, and U.S. immigration documentation under one roof.",
  },
  {
    number: "02",
    title: "Practical Systems & AI",
    description:
      "Modern workflows, direct inquiry routing, and AI-assisted support built to turn operational complexity into clear client action.",
  },
  {
    number: "03",
    title: "Accountable Delivery",
    description:
      "Clear scopes, documented handoffs, and tailored consultations so every engagement starts with realistic expectations.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-white border-t border-gray-200/70 py-16 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <RevealOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-gray-100">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#dd1c3f] mb-2">
                ABOUT MERAKI INTL CORP
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                One enterprise backbone across logistics, building, and digital growth.
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
              <p>
                Meraki Intl Corp  coordinates specialized
                operating divisions for clients who need dependable execution
                without juggling disconnected vendors.
              </p>
              <p>
                From 24/7 dispatch and contracting practices to custom web
                platforms and administrative U.S. immigration paperwork support,
                each track is structured for direct consultation and follow-through.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/consultation"
                  className="inline-flex items-center justify-center bg-[#063e63] hover:bg-[#dd1c3f] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
                >
                  Request Consultation
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center border border-gray-200 hover:border-[#063e63] text-[#0F172A] text-sm font-semibold px-5 py-2.5 rounded-lg transition"
                >
                  Explore Divisions
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-gray-200/90 bg-[#F8FAFC] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex w-9 h-9 rounded-lg bg-white border border-gray-200 text-[#063e63] text-xs font-extrabold items-center justify-center mb-4">
                    {pillar.number}
                  </span>
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}