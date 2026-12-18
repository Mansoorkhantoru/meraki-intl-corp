"use client";

import React, { useState } from "react";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const INITIAL_FORM_STATE = {
  name: "",
  company: "",
  phone: "",
  email: "",
  projectAddress: "",
  startDate: "",
  scopeOfWork: "",
};

export default function NyDobSuperintendentPage() {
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
          subject:
            "New NYC DOB Construction Superintendent Inquiry - Meraki Intl Corp",
          from_name: formState.name,
          replyto: formState.email,
          ...formState,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to submit superintendent consultation request."
        );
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
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] px-4 sm:px-8 py-14 lg:py-20">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#063e63]">
          <Link href="/services" className="hover:underline">
            ← Services Directory
          </Link>
          <span>/</span>
          <Link
            href="/divisions/domestic-and-commercial-construction"
            className="hover:underline"
          >
            Residential &amp; Commercial Construction
          </Link>
          <span className="text-gray-400">/</span>
          <Link
            href="/divisions/domestic-and-commercial-construction/nyc-dob-construction-superintendent"
            className="hover:underline"
          >
            Construction Division
          </Link>
        </div>

        {/* Hero / Overview */}
        <RevealOnScroll>
          <section className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-[#0F172A] text-white text-xs font-bold">
                02.e
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#dd1c3f]">
                NYC DOB Compliance &amp; Supervision
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              NYC DOB–Registered Construction Superintendent Services
            </h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Meraki International Corp provides on-site construction
              superintendent services for eligible New York City projects. We
              work with owners and general contractors to coordinate site
              activities, document field conditions, and follow up on safety and
              construction issues throughout the project.
            </p>

            {/* Consultation Box */}
            <div className="bg-[#F8FAFC] border border-gray-200/80 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">
                  Request a Consultation
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Share your project address, scope of work, and anticipated
                  start date so we can review your needs and confirm
                  availability.
                </p>
              </div>
              <a
                href="#request-consultation"
                className="shrink-0 inline-flex items-center justify-center bg-[#063e63] hover:bg-[#dd1c3f] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-lg transition"
              >
                Discuss Your Project
              </a>
            </div>
          </section>
        </RevealOnScroll>

        {/* Consultation Form */}
        <RevealOnScroll>
          <section
            id="request-consultation"
            className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
          >
            <h2 className="text-2xl font-extrabold tracking-tight mb-2">
              Discuss Your Project
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-6">
              Enter your NYC project address, scope of work, and target start
              date to check superintendent availability.
            </p>

            {submitted ? (
              <div className="bg-slate-50 border border-[#063e63]/25 text-[#0F172A] rounded-xl p-5 text-sm space-y-3">
                <p className="font-semibold">
                  Your consultation request has been sent. Our team will review
                  your project address and schedule and follow up shortly.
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
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  name="company"
                  placeholder="Company / GC (optional)"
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
                  placeholder="Phone Number"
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
                  placeholder="Email Address"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  name="projectAddress"
                  required
                  placeholder="NYC Project Address"
                  value={formState.projectAddress}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      projectAddress: e.target.value,
                    })
                  }
                  className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  name="startDate"
                  required
                  placeholder="Anticipated Start Date"
                  value={formState.startDate}
                  onChange={(e) =>
                    setFormState({ ...formState, startDate: e.target.value })
                  }
                  className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                />
                <textarea
                  name="scopeOfWork"
                  rows={4}
                  required
                  placeholder="Scope of work, DOB filing/permit stage, and site coordination needs"
                  value={formState.scopeOfWork}
                  onChange={(e) =>
                    setFormState({ ...formState, scopeOfWork: e.target.value })
                  }
                  className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2"
                />

                {errorMessage && (
                  <div className="sm:col-span-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-[#dd1c3f] font-medium">
                    {errorMessage}
                  </div>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-[#dd1c3f] disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
                  >
                    <span>
                      {submitting ? "Sending..." : "Request Consultation"}
                    </span>
                    <span>→</span>
                  </button>
                </div>
              </form>
            )}
          </section>
        </RevealOnScroll>
      </div>
    </main>
  );
}