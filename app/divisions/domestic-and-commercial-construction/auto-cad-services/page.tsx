"use client";

import React, { useState } from "react";
import Link from "next/link";

const CAD_DELIVERABLES = [
  {
    title: "Architectural & MEP 2D/3D CAD Drafting",
    description:
      "Clean, organized 2D and 3D CAD drafting prepared from field measurements, sketches, or marked-up plans.",
  },
  {
    title: "Permit & Working Drawings",
    description:
      "Clear plan sheets, existing-condition floor plans, and drawing revisions formatted for project review and permitting.",
  },
  {
    title: "As-Built Documentation",
    description:
      "Accurate as-built drawings reflecting on-site conditions and approved revisions for records and future work.",
  },
];

export default function AutoCadServicesPage() {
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
          <span className="font-semibold text-[#0F172A]">
            d. Auto Cad Services (Drafting, As-Builts etc.)
          </span>
        </div>

        {/* Hero */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D63DC] mb-2">
            CONSTRUCTION DIVISION · SUB-SERVICE D
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight mb-4">
            AutoCAD Drafting &amp; As-Built Drawings
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl mb-8">
            Architectural &amp; MEP 2D/3D CAD drafting, permit drawings, and
            as-built documentation. We prepare and update AutoCAD drawings from
            field measurements, sketches, or marked-up plans.
          </p>

          <a
            href="#request-quote"
            className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
          >
            <span>Request a Construction Quote</span>
            <span>→</span>
          </a>
        </div>

        {/* CAD Deliverables */}
        <section className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            Drafting &amp; Documentation Scope
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CAD_DELIVERABLES.map((item) => (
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

        {/* Request a Construction Quote Form */}
        <section
          id="request-quote"
          className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
        >
          <h2 className="text-2xl font-extrabold tracking-tight mb-2">
            Request AutoCAD or As-Built Services
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            Share your markups, sketches, field notes, or drawing requirements.
          </p>

          {submitted ? (
            <div className="bg-blue-50 border border-blue-200 text-[#0F172A] rounded-xl p-5 text-sm font-medium">
              Thank you! Your AutoCAD service request has been received and we
              will follow up shortly.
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
                placeholder="Target Turnaround / Deadline"
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Describe drafting, permit drawings, or as-built updates needed"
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