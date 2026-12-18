"use client";

import React, { useState } from "react";
import Link from "next/link";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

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

const INITIAL_FORM_STATE = {
  name: "",
  company: "",
  phone: "",
  email: "",
  projectLocation: "",
  targetDate: "",
  plansLink: "",
  description: "",
};

export default function EstimatingPage() {
  const [formState, setFormState] = useState(INITIAL_FORM_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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
          subject: "New Construction Estimating Quote Request - Meraki Intl Corp",
          from_name: formState.name,
          replyto: formState.email,
          ...formState,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to submit estimating request.");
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
          <span className="font-semibold text-[#0F172A]">Estimating</span>
        </div>

        {/* Hero */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#dd1c3f] mb-2">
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
            className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-[#dd1c3f] text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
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
                <span className="inline-block text-xs font-extrabold text-[#063e63] bg-slate-100 px-2.5 py-1 rounded-md mb-3">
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
            <div className="bg-slate-50 border border-[#063e63]/25 text-[#0F172A] rounded-xl p-5 text-sm space-y-3">
              <p className="font-semibold">
                Your estimating quote request has been submitted. We will review
                your project scope and follow up shortly.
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
                name="targetDate"
                required
                placeholder="Target Start Date or Bid Deadline"
                value={formState.targetDate}
                onChange={(e) =>
                  setFormState({ ...formState, targetDate: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                name="plansLink"
                placeholder="Upload plans or photos link / notes (optional)"
                value={formState.plansLink}
                onChange={(e) =>
                  setFormState({ ...formState, plansLink: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2 lg:col-span-3"
              />
              <textarea
                name="description"
                rows={3}
                placeholder="Project description & estimating requirements"
                value={formState.description}
                onChange={(e) =>
                  setFormState({ ...formState, description: e.target.value })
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