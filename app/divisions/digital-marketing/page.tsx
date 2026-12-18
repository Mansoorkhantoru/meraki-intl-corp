"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

interface MarketingService {
  id: string;
  categoryKey: "ads" | "design" | "social" | "seo";
  code: string;
  title: string;
  tag: string;
  description: string;
  items: string[];
}

const MARKETING_SERVICES: MarketingService[] = [
  {
    id: "paid-ads-lead-gen",
    categoryKey: "ads",
    code: "01",
    title: "Paid Advertising & Lead Generation",
    tag: "PAID MEDIA / LEADS",
    description:
      "Targeted ad campaigns and funnel optimization focused on qualified leads, retargeting, and measurable return.",
    items: [
      "Facebook and Instagram Ads",
      "Google Search Ads",
      "TikTok Ads",
      "Lead generation campaigns",
      "Retargeting campaigns",
      "Campaign optimization",
    ],
  },
  {
    id: "graphic-design-creative",
    categoryKey: "design",
    code: "02",
    title: "Graphic Design & Creative Solutions",
    tag: "BRAND / VISUALS",
    description:
      "Cohesive visual assets for social channels, print collateral, promotions, and sales decks.",
    items: [
      "Social media post designs",
      "Business flyers and brochures",
      "Promotional banners",
      "Restaurant menu designs",
      "Marketing presentations",
      "Advertising creatives and thumbnails",
    ],
  },
  {
    id: "social-media-management",
    categoryKey: "social",
    code: "03",
    title: "Social Media Management",
    tag: "CHANNELS / COMMUNITY",
    description:
      "Consistent publishing calendars, channel oversight, and active audience engagement across major platforms.",
    items: [
      "Facebook and Instagram management",
      "TikTok management",
      "LinkedIn management",
      "Monthly content calendars",
      "Community management",
      "Comment and inbox management",
    ],
  },
  {
    id: "seo-search-marketing",
    categoryKey: "seo",
    code: "04",
    title: "SEO & Search Engine Marketing",
    tag: "SEARCH / VISIBILITY",
    description:
      "On-page, technical, and local search improvements paired with performance audits to grow organic reach.",
    items: [
      "On-page SEO",
      "Technical SEO",
      "Keyword research",
      "Local SEO",
      "Google Business Profile optimization",
      "Website performance analysis",
    ],
  },
];

const INITIAL_FORM_DATA = {
  name: "",
  phone: "",
  email: "",
  service: "Paid Advertising & Lead Generation",
  businessName: "",
  goals: "",
};

export default function DigitalMarketingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    service: string;
  } | null>(null);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const visibleServices = useMemo(() => {
    if (selectedCategory === "all") return MARKETING_SERVICES;
    return MARKETING_SERVICES.filter(
      (srv) => srv.categoryKey === selectedCategory
    );
  }, [selectedCategory]);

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
          subject: `New Digital Marketing Inquiry (${formData.service}) - Meraki Intl Corp`,
          from_name: formData.name,
          replyto: formData.email,
          ...formData,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to submit digital marketing inquiry."
        );
      }

      setSubmittedSummary({
        name: formData.name,
        service: formData.service,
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
            Digital Marketing
          </span>
        </div>

        {/* Hero Section */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-3.5 py-1 text-xs font-bold text-[#dd1c3f] mb-4">
            <span>DIVISION 04 · PROFESSIONAL DIGITAL MARKETING</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight mb-4">
            Paid Ads, Creative Design, Social Media &amp; SEO
          </h1>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl mb-8">
            Targeted lead-generation campaigns, brand and promotional graphics,
            day-to-day social channel management, and search visibility built
            to help businesses attract and convert customers.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#marketing-inquiry"
              className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-[#dd1c3f] text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
            >
              <span>Request Marketing Plan</span>
              <span>→</span>
            </a>
            <a
              href="#services-list"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-[#0F172A] text-sm font-semibold px-6 py-3 rounded-lg border border-gray-200 transition"
            >
              <span>Browse Services</span>
            </a>
          </div>
        </div>

        {/* Filter & 4 Core Pillars */}
        <section id="services-list" className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                Digital Marketing Services
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Filter by service area to review deliverables
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All (4)" },
                { key: "ads", label: "Paid Ads & Leads" },
                { key: "design", label: "Graphic Design" },
                { key: "social", label: "Social Media" },
                { key: "seo", label: "SEO" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedCategory(tab.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    selectedCategory === tab.key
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
            {visibleServices.map((srv) => (
              <div
                key={srv.id}
                className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-extrabold text-[#063e63] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">
                      {srv.code}
                    </span>
                    <span className="text-[10px] font-bold tracking-wider text-gray-400">
                      {srv.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                    {srv.description}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 mb-6">
                    {srv.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#063e63] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#marketing-inquiry"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData((prev) => ({ ...prev, service: srv.title }));
                  }}
                  className="inline-flex items-center justify-center bg-[#0F172A] hover:bg-[#063e63] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition"
                >
                  Inquire About {srv.title} →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Inquiry Form */}
        <section
          id="marketing-inquiry"
          className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
        >
          <h2 className="text-2xl font-extrabold tracking-tight mb-2">
            Start a Digital Marketing Campaign
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            Share your business and marketing goals to get a tailored proposal.
          </p>

          {submitted && submittedSummary ? (
            <div className="bg-slate-50 border border-[#063e63]/25 text-[#0F172A] rounded-xl p-5 text-sm space-y-3">
              <p className="font-medium">
                Thank you, <strong>{submittedSummary.name}</strong>. Your
                inquiry for <strong>{submittedSummary.service}</strong> has been
                sent.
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
                name="name"
                required
                placeholder="Your Name *"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                name="phone"
                required
                placeholder="Phone Number *"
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
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <select
                name="service"
                value={formData.service}
                onChange={(e) =>
                  setFormData({ ...formData, service: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white"
              >
                {MARKETING_SERVICES.map((srv) => (
                  <option key={srv.id} value={srv.title}>
                    {srv.title}
                  </option>
                ))}
              </select>
              <input
                type="text"
                name="businessName"
                placeholder="Business / Brand Name"
                value={formData.businessName}
                onChange={(e) =>
                  setFormData({ ...formData, businessName: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2"
              />
              <textarea
                name="goals"
                rows={3}
                placeholder="Share your target audience, channels, or monthly goals"
                value={formData.goals}
                onChange={(e) =>
                  setFormData({ ...formData, goals: e.target.value })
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
                    {submitting ? "Sending..." : "Request Marketing Plan"}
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