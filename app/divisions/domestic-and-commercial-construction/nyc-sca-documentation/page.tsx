"use client";

import React, { useState } from "react";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const SCA_PHASES = [
  {
    phase: "Bidding",
    support:
      "Organize bid forms, compile subcontractor quotes, track addenda, and review the bid package against the solicitation checklist.",
  },
  {
    phase: "Preconstruction",
    support:
      "Set up document logs and track requested insurance, subcontractor paperwork, and kickoff documents.",
  },
  {
    phase: "Construction",
    support:
      "Maintain RFI and submittal logs, organize daily reports and progress photos, and compile backup for change orders and payment applications.",
  },
  {
    phase: "Closeout",
    support:
      "Track punch list items and outstanding documents. Compile warranties, operation and maintenance manuals, and as-built drawings for the final closeout package.",
  },
];

const INITIAL_FORM_STATE = {
  name: "",
  company: "",
  phone: "",
  email: "",
  projectPhase: "Bidding",
  contractOrProject: "",
  notes: "",
};

export default function NyScaDocumentationPage() {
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
          subject: "New NYC SCA Documentation Request - Meraki Intl Corp",
          from_name: formState.name,
          replyto: formState.email,
          ...formState,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to submit SCA documentation request."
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
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] px-6 sm:px-8 py-14 lg:py-20">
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
            href="/divisions/domestic-and-commercial-construction/nyc-sca-documentation"
            className="hover:underline"
          >
            Construction Division
          </Link>
        </div>

        {/* Hero / Overview */}
        <RevealOnScroll>
          <section className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-[#0F172A] text-white text-xs font-bold">
                02.f
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#dd1c3f]">
                NYC SCA Project Documentation
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                NYC School Construction Authority (SCA) Project Documentation
              </h1>
              <p className="text-sm sm:text-base font-semibold text-[#063e63]">
                Paperwork support for general contractors and subcontractors,
                from bid preparation through final closeout.
              </p>
            </div>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Meraki International Corp helps contractors organize and track
              project paperwork for New York City School Construction Authority
              (NYC SCA) projects. Drawing on experience supporting SCA projects
              for a general contractor, we help your team prepare bid packages,
              keep construction records current, and assemble closeout documents
              for submission.
            </p>

            {/* Phase Table */}
            <div className="overflow-x-auto border border-gray-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#F8FAFC] border-b border-gray-200 text-[#0F172A]">
                  <tr>
                    <th className="px-4 py-3 font-bold w-40">Project phase</th>
                    <th className="px-4 py-3 font-bold">Documentation support</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-600">
                  {SCA_PHASES.map((item) => (
                    <tr key={item.phase}>
                      <td className="px-4 py-3 font-semibold text-[#0F172A] align-top">
                        {item.phase}
                      </td>
                      <td className="px-4 py-3">{item.support}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* CTA */}
            <div className="pt-1">
              <a
                href="#request-sca-support"
                className="inline-flex items-center justify-center bg-[#063e63] hover:bg-[#dd1c3f] text-white text-sm font-semibold px-5 py-3 rounded-lg transition"
              >
                Request SCA Documentation Support
              </a>
            </div>
          </section>
        </RevealOnScroll>

        {/* SCA Support Form */}
        <RevealOnScroll>
          <section
            id="request-sca-support"
            className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
          >
            <h2 className="text-2xl font-extrabold tracking-tight mb-2">
              Request SCA Documentation Support
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-6">
              Share your current project phase, school/contract reference, and
              paperwork priorities.
            </p>

            {submitted ? (
              <div className="bg-slate-50 border border-[#063e63]/25 text-[#0F172A] rounded-xl p-5 text-sm space-y-3">
                <p className="font-semibold">
                  Your SCA documentation request has been sent. Our team will
                  review your phase requirements and follow up shortly.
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
                  placeholder="Contractor / Company Name"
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
                <select
                  name="projectPhase"
                  value={formState.projectPhase}
                  onChange={(e) =>
                    setFormState({ ...formState, projectPhase: e.target.value })
                  }
                  className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white"
                >
                  {SCA_PHASES.map((item) => (
                    <option key={item.phase} value={item.phase}>
                      {item.phase}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  name="contractOrProject"
                  placeholder="NYC School / Contract # (optional)"
                  value={formState.contractOrProject}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      contractOrProject: e.target.value,
                    })
                  }
                  className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                />
                <textarea
                  name="notes"
                  rows={4}
                  required
                  placeholder="Bid checklist items, RFIs, submittals, change orders, or closeout package details"
                  value={formState.notes}
                  onChange={(e) =>
                    setFormState({ ...formState, notes: e.target.value })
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
                      {submitting
                        ? "Sending..."
                        : "Request SCA Documentation Support"}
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