"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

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

export default function DigitalMarketingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Paid Advertising & Lead Generation",
    businessName: "",
    goals: "",
  });

  const visibleServices = useMemo(() => {
    if (selectedCategory === "all") return MARKETING_SERVICES;
    return MARKETING_SERVICES.filter(
      (srv) => srv.categoryKey === selectedCategory
    );
  }, [selectedCategory]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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
          <Link href="/services" className="hover:text-[#1D63DC] font-medium">
            Divisions
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#0F172A]">
            Digital Marketing
          </span>
        </div>

        {/* Hero Section */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-3.5 py-1 text-xs font-bold text-[#1D63DC] mb-4">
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
              className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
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
                      ? "bg-[#1D63DC] text-white border-[#1D63DC]"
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
                    <span className="text-xs font-extrabold text-[#1D63DC] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md">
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
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D63DC] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#marketing-inquiry"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, service: srv.title }))
                  }
                  className="inline-flex items-center justify-center bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition"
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

          {submitted ? (
            <div className="bg-blue-50 border border-blue-200 text-[#0F172A] rounded-xl p-5 text-sm font-medium">
              Thank you, <strong>{formData.name}</strong>. Your inquiry for{" "}
              <strong>{formData.service}</strong> has been received.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <input
                type="text"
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
                required
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <select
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
                placeholder="Business / Brand Name"
                value={formData.businessName}
                onChange={(e) =>
                  setFormData({ ...formData, businessName: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2"
              />
              <textarea
                rows={3}
                placeholder="Share your target audience, channels, or monthly goals"
                value={formData.goals}
                onChange={(e) =>
                  setFormData({ ...formData, goals: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2 lg:col-span-3"
              />
              <div className="sm:col-span-2 lg:col-span-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
                >
                  <span>Request Marketing Plan</span>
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