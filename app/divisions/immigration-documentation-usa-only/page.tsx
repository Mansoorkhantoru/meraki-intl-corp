"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

interface DocumentationCategory {
  id: string;
  filterKey: "family" | "work" | "greencard" | "citizenship";
  code: string;
  title: string;
  formsHint: string;
  description: string;
  deliverables: string[];
}

const DOCUMENTATION_CATEGORIES: DocumentationCategory[] = [
  {
    id: "family-petitions",
    filterKey: "family",
    code: "01",
    title: "Family-Based Petitions & Sponsorship",
    formsHint: "I-130, I-864, I-129F & Supporting Evidence",
    description:
      "Structured document assembly, relationship evidence indexing, and sponsorship packet organization for U.S. citizens and permanent residents.",
    deliverables: [
      "Petition packet checklist & civil document organization",
      "Affidavit of Support (I-864) financial document compilation",
      "Cover letter & exhibit indexing for clean filing",
    ],
  },
  {
    id: "adjustment-greencard",
    filterKey: "greencard",
    code: "02",
    title: "Adjustment of Status & Green Card Renewals",
    formsHint: "I-485, I-765, I-131, I-90 & I-751",
    description:
      "End-to-end paperwork preparation for adjustment of status applications, work permits (EAD), advance parole travel documents, and card renewals.",
    deliverables: [
      "Complete form data entry & consistency cross-checking",
      "Concurrent filing assembly (AOS + EAD + Travel Document)",
      "Condition removal & 10-year Green Card renewal packets",
    ],
  },
  {
    id: "employment-visas",
    filterKey: "work",
    code: "03",
    title: "Employment & Business Visa Documentation",
    formsHint: "H-1B, L-1, O-1, E-2 & PERM Support Packets",
    description:
      "Administrative documentation support for U.S. employers and professionals preparing work visa petitions, credential evaluations, and supporting exhibits.",
    deliverables: [
      "Employer & beneficiary document checklist coordination",
      "Academic, experience & supporting exhibit compilation",
      "Extension, amendment & transfer documentation formatting",
    ],
  },
  {
    id: "citizenship-naturalization",
    filterKey: "citizenship",
    code: "04",
    title: "Naturalization & U.S. Citizenship",
    formsHint: "N-400 & N-600 Documentation Support",
    description:
      "Thorough travel history verification, residence timeline organization, and application packet preparation for eligible permanent residents.",
    deliverables: [
      "5-year / 3-year residence & travel history log review",
      "Supporting civil, tax & marital documentation checklist",
      "Pre-submission completeness & accuracy audit",
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Share Your Case Category & Timeline",
    description:
      "Tell us which U.S. immigration filing category you are preparing for, whether you are inside or outside the U.S., and your target filing date.",
  },
  {
    step: "02",
    title: "Checklist & Document Collection",
    description:
      "We provide a tailored document checklist and review your civil records, IDs, translations, and supporting evidence for completeness.",
  },
  {
    step: "03",
    title: "Packet Assembly & Final Review",
    description:
      "We organize forms, supporting exhibits, and cover sheets into a structured, ready-to-file submission package for your review.",
  },
];

const QUALITY_STANDARDS = [
  {
    title: "USA Filings Only",
    description:
      "Focused exclusively on U.S. immigration forms, USCIS packet standards, and consular documentation requirements.",
  },
  {
    title: "Accuracy & Consistency Checks",
    description:
      "Every date, address, employment history entry, and name spelling is cross-checked across all forms and supporting documents.",
  },
  {
    title: "Confidential Document Handling",
    description:
      "Passports, civil certificates, tax transcripts, and personal records are handled under strict privacy and confidentiality practices.",
  },
];

const INITIAL_FORM_DATA = {
  fullName: "",
  phone: "",
  email: "",
  currentLocation: "",
  category: "Family-Based Petitions & Sponsorship",
  filingLocation: "Inside the USA (USCIS)",
  notes: "",
};

export default function ImmigrationDocumentationUsaPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    fullName: string;
    category: string;
  } | null>(null);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const filteredCategories = useMemo(() => {
    if (selectedFilter === "all") return DOCUMENTATION_CATEGORIES;
    return DOCUMENTATION_CATEGORIES.filter(
      (item) => item.filterKey === selectedFilter
    );
  }, [selectedFilter]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
          subject: `New USA Immigration Documentation Inquiry (${formData.category}) - Meraki Intl Corp`,
          from_name: formData.fullName,
          replyto: formData.email,
          ...formData,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to submit documentation inquiry."
        );
      }

      setSubmittedSummary({
        fullName: formData.fullName,
        category: formData.category,
      });
      setSubmitted(true);
      setFormData(INITIAL_FORM_DATA);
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
          <Link href="/" className="hover:text-[#063e63] font-medium">
            Home
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#063e63] font-medium">
            Services
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#0F172A]">
            Immigration Documentation USA Only
          </span>
        </div>

        {/* Hero Section */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-3.5 py-1 text-xs font-bold text-[#dd1c3f] mb-4">
            <span>DIVISION 06 · UNITED STATES FILINGS ONLY</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight mb-4">
            Immigration Documentation Services (USA Only)
          </h1>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl mb-8">
            Dedicated U.S. immigration paperwork preparation, supporting
            evidence organization, and form packet assembly for individuals,
            families, and employers—focused strictly on United States filings.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#request-assistance"
              className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-[#dd1c3f] text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
            >
              <span>Request Documentation Support</span>
              <span>→</span>
            </a>
            <a
              href="#categories"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-[#0F172A] text-sm font-semibold px-6 py-3 rounded-lg border border-gray-200 transition"
            >
              <span>Explore Filing Categories</span>
            </a>
          </div>
        </div>

        {/* Filing Categories (with useMemo filter) */}
        <section id="categories" className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                U.S. Documentation Categories
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Structured form preparation and packet assembly across major
                U.S. immigration pathways
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Categories" },
                { key: "family", label: "Family" },
                { key: "greencard", label: "Green Card / AOS" },
                { key: "work", label: "Employment" },
                { key: "citizenship", label: "Citizenship" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedFilter(tab.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    selectedFilter === tab.key
                      ? "bg-[#063e63] text-white border-[#063e63]"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCategories.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-extrabold text-[#063e63] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">
                      {item.code}
                    </span>
                    <span className="text-[11px] font-semibold text-gray-500">
                      {item.formsHint}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                    {item.description}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 mb-6">
                    {item.deliverables.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#063e63] mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#request-assistance"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData((prev) => ({ ...prev, category: item.title }));
                  }}
                  className="inline-flex items-center justify-center bg-[#0F172A] hover:bg-[#063e63] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition"
                >
                  Start Documentation Review →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            How Our Documentation Process Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {WORKFLOW_STEPS.map((item) => (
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

        {/* Quality Standards & Important Notice */}
        <section className="mb-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {QUALITY_STANDARDS.map((std) => (
              <div
                key={std.title}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-2xs"
              >
                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {std.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {std.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-amber-950">
            <strong>Important Notice:</strong> We provide administrative
            immigration documentation preparation, form clerical support, and
            packet organization services for U.S. filings only. We are not a
            law firm and do not provide legal advice or legal representation
            before USCIS or immigration courts.
          </div>
        </section>

        {/* Inquiry Form */}
        <section
          id="request-assistance"
          className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
        >
          <h2 className="text-2xl font-extrabold tracking-tight mb-2">
            Request U.S. Immigration Documentation Support
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            Share your filing category and details below, and our documentation
            coordinator will follow up with a checklist and next steps.
          </p>

          {submitted && submittedSummary ? (
            <div className="bg-slate-50 border border-[#063e63]/25 text-[#0F172A] rounded-xl p-5 text-sm space-y-3">
              <p className="font-medium">
                Thank you, <strong>{submittedSummary.fullName}</strong>! Your
                U.S. immigration documentation inquiry for{" "}
                <strong>{submittedSummary.category}</strong> has been received.
                Our team will review your details and reach out shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-[#063e63] hover:underline cursor-pointer"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <input
                type="text"
                name="fullName"
                required
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                name="phone"
                required
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                name="currentLocation"
                required
                placeholder="Current City & State / Country"
                value={formData.currentLocation}
                onChange={(e) =>
                  setFormData({ ...formData, currentLocation: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <select
                name="category"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white"
              >
                {DOCUMENTATION_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.title}>
                    {cat.title}
                  </option>
                ))}
              </select>
              <select
                name="filingLocation"
                value={formData.filingLocation}
                onChange={(e) =>
                  setFormData({ ...formData, filingLocation: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white"
              >
                <option value="Inside the USA (USCIS)">
                  Inside the USA (USCIS)
                </option>
                <option value="Outside the USA (Consular Processing)">
                  Outside the USA (Consular Processing)
                </option>
              </select>
              <textarea
                name="notes"
                rows={3}
                placeholder="Briefly describe the forms, petition type, or timeline you need assistance with"
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2 lg:col-span-3"
              />

              {errorMessage && (
                <div className="sm:col-span-2 lg:col-span-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-[#dd1c3f] font-medium">
                  {errorMessage}
                </div>
              )}

              <div className="sm:col-span-2 lg:col-span-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-[#dd1c3f] disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
                >
                  <span>
                    {submitting
                      ? "Sending..."
                      : "Request Documentation Support"}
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