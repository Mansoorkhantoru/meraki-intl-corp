"use client";

import React, { useState } from "react";
import Link from "next/link";

const CM_AREAS = [
  {
    title: "Schedule Control",
    description:
      "Tracking project timelines, critical milestones, and dependencies so work stays organized from start to finish.",
  },
  {
    title: "Subcontractor Coordination",
    description:
      "Managing schedules, site access, and trade coordination across subcontractors and project stakeholders.",
  },
  {
    title: "Quality Assurance & Change Control",
    description:
      "Monitoring work quality, tracking changes and site conditions, and documenting approvals before added work proceeds.",
  },
  {
    title: "Budget Oversight & Closeout",
    description:
      "Monitoring cost tracking, progress reporting, and organizing closeout documentation cleanly.",
  },
];

export default function ConstructionManagementPage() {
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
            c. Construction Management Services
          </span>
        </div>

        {/* Hero */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D63DC] mb-2">
            CONSTRUCTION DIVISION · SUB-SERVICE C
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight mb-4">
            Construction Management Services
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl mb-8">
            Schedule control, subcontractor coordination, quality assurance, and
            budget oversight—helping owners and contractors manage schedules,
            track progress and changes, and organize closeout documents.
          </p>

          <a
            href="#request-quote"
            className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
          >
            <span>Request a Construction Quote</span>
            <span>→</span>
          </a>
        </div>

        {/* CM Core Areas */}
        <section className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            Management &amp; Oversight Scope
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CM_AREAS.map((area) => (
              <div
                key={area.title}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-2xs"
              >
                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {area.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {area.description}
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
            Request Construction Management Support
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            Share your project location, timeline, and management needs.
          </p>

          {submitted ? (
            <div className="bg-blue-50 border border-blue-200 text-[#0F172A] rounded-xl p-5 text-sm font-medium">
              Your request has been received. We will follow up to discuss your
              project schedule and management scope.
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
                placeholder="Target Start Date"
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Project overview, schedule milestones, and updates cadence needed"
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