"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

const CONSTRUCTION_TRACKS = [
  {
    id: "residential",
    title: "Residential Construction",
    description:
      "We help homeowners plan and carry out renovations, repairs, and property improvements. Share your project goals, and we'll review the scope and discuss the next steps.",
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    description:
      "We support commercial renovations, interior build-outs, and property improvements, coordinating work around site access, project milestones, and your operating schedule.",
  },
];

const EXECUTION_PILLARS = [
  {
    title: "Turnkey Building Execution",
    description:
      "Structured delivery from pre-construction planning and site prep through build-out and final walkthrough.",
  },
  {
    title: "Structural Build-Outs & Site Contracting",
    description:
      "Coordinated trade execution, site safety practices, and clear milestone tracking on residential and commercial sites.",
  },
  {
    title: "Scope Changes & Progress Updates",
    description:
      "If scope changes or site conditions arise, we review pricing/schedule impacts and document approval before proceeding—with agreed update intervals.",
  },
];

export default function ConstructionSubPage() {
  const [selectedTrack, setSelectedTrack] = useState<string>("all");
  const [submitted, setSubmitted] = useState(false);

  const visibleTracks = useMemo(() => {
    if (selectedTrack === "all") return CONSTRUCTION_TRACKS;
    return CONSTRUCTION_TRACKS.filter((t) => t.id === selectedTrack);
  }, [selectedTrack]);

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
          <span className="font-semibold text-[#0F172A]">b. Construction</span>
        </div>

        {/* Hero */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D63DC] mb-2">
            CONSTRUCTION DIVISION · SUB-SERVICE B
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight mb-4">
            Domestic &amp; Commercial Construction
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl mb-8">
            Turnkey domestic and commercial building execution, structural
            build-outs, and site contracting for homeowners, property owners,
            and commercial spaces.
          </p>

          <a
            href="#request-quote"
            className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
          >
            <span>Request a Construction Quote</span>
            <span>→</span>
          </a>
        </div>

        {/* Residential vs Commercial Filter */}
        <section className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Construction Services
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All" },
                { key: "residential", label: "Residential" },
                { key: "commercial", label: "Commercial" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedTrack(tab.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    selectedTrack === tab.key
                      ? "bg-[#1D63DC] text-white border-[#1D63DC]"
                      : "bg-white text-gray-700 border-gray-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleTracks.map((track) => (
              <div
                key={track.id}
                className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
              >
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  {track.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {track.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Execution & Communication Standards */}
        <section className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            How We Execute &amp; Communicate
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EXECUTION_PILLARS.map((item) => (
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
            Request a Construction Quote
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            Tell us about your renovation, build-out, or site project and
            desired timeline.
          </p>

          {submitted ? (
            <div className="bg-blue-50 border border-blue-200 text-[#0F172A] rounded-xl p-5 text-sm font-medium">
              Thank you! Your construction quote request has been received.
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
                placeholder="Project scope, site details, and goals"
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