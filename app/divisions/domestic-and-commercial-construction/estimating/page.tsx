"use client";

import React, { useState } from "react";
import Link from "next/link";

const ESTIMATING_SCOPE = [
  {
    title: "Quantity Takeoffs",
    description:
      "Detailed material and labor quantity counts extracted from architectural, structural, and trade drawings.",
  },
  {
    title: "Material & Labor Cost Breakdowns",
    description:
      "Clear line-item pricing separating materials, labor, equipment, and allowances for accurate budgeting.",
  },
  {
    title: "Pre-Bid Budgeting & Bid Review",
    description:
      "Timely estimates prepared ahead of bid deadlines so you can price work competitively and plan budgets with confidence.",
  },
];

const HOW_TO_START = [
  {
    step: "01",
    title: "Share your project details",
    description:
      "Tell us where the project is, what estimating scope you need, and your bid or target start date.",
  },
  {
    step: "02",
    title: "Send drawings or specifications",
    description:
      "Include plans, scopes, site photos, or sketches if available so we can review exact quantities.",
  },
  {
    step: "03",
    title: "Review scope & estimate",
    description:
      "We walk through deliverables, turnaround timing, and pricing with you before finalizing.",
  },
];

export default function EstimatingPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] px-6 sm:px-8 py-12 lg:py-18">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#1D63DC] font-medium">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/divisions/domestic-and-commercial-construction"
            className="hover:text-[#1D63DC] font-medium"
          >
            Domestic and Commercial Construction
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#0F172A]">a. Estimating</span>
        </div>

        {/* Hero */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D63DC] mb-2">
            CONSTRUCTION DIVISION · SUB-SERVICE A
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight mb-4">
            Construction Estimating &amp; Quantity Takeoffs
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl mb-8">
            Detailed quantity takeoffs, material &amp; labor cost breakdowns,
            and pre-bid budgeting for domestic and commercial projects. Send us
            your drawings, specifications, and bid deadline to plan your budget
            accurately.
          </p>

          <a
            href="#request-quote"
            className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
          >
            <span>Request a Construction Quote</span>
            <span>→</span>
          </a>
        </div>

        {/* Core Deliverables */}
        <section className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            What Our Estimating Covers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ESTIMATING_SCOPE.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-2xs"
              >
                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How to Get Started */}
        <section className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            How to Get Started
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_TO_START.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-2xs"
              >
                <span className="inline-block text-xs font-extrabold text-[#1D63DC] bg-blue-50 px-2.5 py-1 rounded-md mb-3">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Request a Construction Quote Form */}
        <section
          id="request-quote"
          className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
        >
          <h2 className="text-2xl font-extrabold tracking-tight mb-2">
            Request a Construction Quote
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            Share your project details, drawings, or bid deadline and we&apos;ll
            follow up.
          </p>

          {submitted ? (
            <div className="bg-blue-50 border border-blue-200 text-[#0F172A] rounded-xl p-5 text-sm font-medium">
              Your estimating quote request has been submitted. We will review
              your project scope and follow up shortly.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Name"
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Company (optional)"
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Phone"
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email"
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Project Location"
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Target Start Date or Bid Deadline"
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Upload plans or photos link / notes (optional)"
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2 lg:col-span-3"
              />
              <textarea
                rows={3}
                placeholder="Project description & estimating requirements"
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2 lg:col-span-3"
              />
              <div className="sm:col-span-2 lg:col-span-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <span>→</span>
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}