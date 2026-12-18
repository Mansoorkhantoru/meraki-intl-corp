"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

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

const INITIAL_FORM_STATE = {
  name: "",
  company: "",
  phone: "",
  email: "",
  projectLocation: "",
  targetStartDate: "",
  scope: "",
};

export default function ConstructionSubPage() {
  const [selectedTrack, setSelectedTrack] = useState<string>("all");
  const [formState, setFormState] = useState(INITIAL_FORM_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const visibleTracks = useMemo(() => {
    if (selectedTrack === "all") return CONSTRUCTION_TRACKS;
    return CONSTRUCTION_TRACKS.filter((t) => t.id === selectedTrack);
  }, [selectedTrack]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setErrorMessage(
        "Form configuration is missing (NEXT_PUBLIC_WEB3FORMS_KEY)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "New Construction Quote Request - Meraki Intl Corp",
          from_name: formState.name,
          replyto: formState.email,
          constructionTrack: selectedTrack,
          ...formState,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to submit construction quote.");
      }

      setSubmitted(true);
      setFormState(INITIAL_FORM_STATE);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong while sending your request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] px-6 sm:px-8 py-12 lg:py-18">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/divisions/domestic-and-commercial-construction"
            className="hover:underline"
          >
            Residential &amp; Commercial Construction
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#0F172A]">Construction</span>
        </div>

        {/* Hero */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#dd1c3f] mb-2">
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
            className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-[#dd1c3f] text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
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
                      ? "bg-[#063e63] text-white border-[#063e63]"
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
            <div className="bg-slate-50 border border-[#063e63]/25 text-[#0F172A] rounded-xl p-5 text-sm space-y-3">
              <p className="font-semibold">
                Thank you! Your construction quote request has been received.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-[#063e63] hover:underline cursor-pointer"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <input
                type="text"
                name="name"
                required
                placeholder="Name"
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                name="company"
                placeholder="Company (optional)"
                value={formState.company}
                onChange={(e) =>
                  setFormState({ ...formState, company: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                name="phone"
                required
                placeholder="Phone"
                value={formState.phone}
                onChange={(e) =>
                  setFormState({ ...formState, phone: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Email"
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                name="projectLocation"
                required
                placeholder="Project Location"
                value={formState.projectLocation}
                onChange={(e) =>
                  setFormState({ ...formState, projectLocation: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                name="targetStartDate"
                required
                placeholder="Target Start Date"
                value={formState.targetStartDate}
                onChange={(e) =>
                  setFormState({ ...formState, targetStartDate: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <textarea
                name="scope"
                rows={3}
                placeholder="Project scope, site details, and goals"
                value={formState.scope}
                onChange={(e) =>
                  setFormState({ ...formState, scope: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2 lg:col-span-3"
              />

              {errorMessage && (
                <div className="sm:col-span-2 lg:col-span-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-[#dd1c3f] font-medium">
                  {errorMessage}
                </div>
              )}

              <div className="sm:col-span-2 lg:col-span-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-[#dd1c3f] disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
                >
                  <span>
                    {submitting ? "Sending..." : "Request a Quote"}
                  </span>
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