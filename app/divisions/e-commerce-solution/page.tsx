"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

interface EcommerceOffer {
  id: string;
  platformType: "shopify" | "custom" | "wordpress";
  code: string;
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
  stack: string[];
}

const ECOMMERCE_OFFERS: EcommerceOffer[] = [
  {
    id: "shopify-stores",
    platformType: "shopify",
    code: "01",
    title: "Shopify Stores",
    badge: "SHOPIFY & SHOPIFY PLUS",
    description:
      "We build fast, conversion-focused Shopify stores with custom storefront themes, product merchandising, collections, and smooth checkout flows.",
    deliverables: [
      "Custom Shopify theme setup & responsive storefront design",
      "Product variants, collections, upsells & cart drawer setup",
      "Payment gateways, shipping zones, tax & app integrations",
    ],
    stack: ["Shopify", "Liquid", "Storefront Apps", "Analytics"],
  },
  {
    id: "custom-ecommerce-web-app",
    platformType: "custom",
    code: "02",
    title: "Custom E-Commerce Website & App",
    badge: "CUSTOM WEB + MOBILE APP",
    description:
      "Tailor-made e-commerce web platforms and mobile shopping apps engineered for unique catalogs, custom workflows, and high-scale growth.",
    deliverables: [
      "Custom e-commerce web application with admin & order management",
      "iOS & Android shopping app experience for mobile buyers",
      "Custom APIs, payment flows, notifications & inventory sync",
    ],
    stack: ["Next.js", "React", "React Native", "Node / APIs"],
  },
  {
    id: "wordpress-woocommerce",
    platformType: "wordpress",
    code: "03",
    title: "WordPress & WooCommerce Stores",
    badge: "WORDPRESS / WOOCOMMERCE",
    description:
      "Flexible WordPress and WooCommerce online stores ideal for content-driven brands that want easy product and blog management.",
    deliverables: [
      "WordPress & WooCommerce store setup with custom layouts",
      "Product catalogs, coupons, order tracking & payment setup",
      "Speed optimization, SEO structure & easy team editing",
    ],
    stack: ["WordPress", "WooCommerce", "Custom Themes", "SEO"],
  },
];

const STORE_FEATURES = [
  {
    title: "Mobile-First Shopping UX",
    description:
      "Clean product grids, fast filtering, and clear calls-to-action designed for both mobile and desktop shoppers.",
  },
  {
    title: "Checkout, Payments & Order Flow",
    description:
      "Streamlined cart-to-checkout journeys, order status visibility, and reliable payment/notification integrations.",
  },
  {
    title: "Performance & Search Readiness",
    description:
      "Optimized images, clean routing, and structured product pages to support fast load times and organic discoverability.",
  },
  {
    title: "End-to-End Engineering by SoftwayHub",
    description:
      "Storefronts, custom web/mobile apps, and integrations are engineered and delivered through our SoftwayHub tech team.",
  },
];

const INITIAL_FORM_DATA = {
  name: "",
  phone: "",
  email: "",
  storeType: "Shopify Store",
  businessName: "",
  details: "",
};

export default function EcommerceSolutionPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    storeType: string;
  } | null>(null);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const visibleOffers = useMemo(() => {
    if (selectedPlatform === "all") return ECOMMERCE_OFFERS;
    return ECOMMERCE_OFFERS.filter(
      (offer) => offer.platformType === selectedPlatform
    );
  }, [selectedPlatform]);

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
          subject: `New E-Commerce Inquiry (${formData.storeType}) - Meraki Intl Corp`,
          from_name: formData.name,
          replyto: formData.email,
          ...formData,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to submit e-commerce inquiry."
        );
      }

      setSubmittedSummary({
        name: formData.name,
        storeType: formData.storeType,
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
            E-Commerce Solution
          </span>
        </div>

        {/* Hero Section */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-3.5 py-1 text-xs font-bold text-[#dd1c3f] mb-4">
            <span>
              E-COMMERCE DIVISION · ENGINEERED WITH{" "}
              <a
                href="https://softwayhub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#063e63]"
              >
                SOFTWAYHUB
              </a>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight mb-4">
            Shopify Stores, Custom E-Commerce Websites &amp; Apps, and WordPress
            Stores
          </h1>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl mb-8">
            We build high-converting online stores and commerce platforms tailored
            to how your business sells—whether you want a fast launch on{" "}
            <strong className="text-[#0F172A]">Shopify</strong>, a{" "}
            <strong className="text-[#0F172A]">
              custom e-commerce website and mobile app
            </strong>
            , or a flexible{" "}
            <strong className="text-[#0F172A]">WordPress / WooCommerce</strong>{" "}
            store.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#store-inquiry"
              className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-[#dd1c3f] text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
            >
              <span>Start Your Store</span>
              <span>→</span>
            </a>
            <a
              href="#platforms"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-[#0F172A] text-sm font-semibold px-6 py-3 rounded-lg border border-gray-200 transition"
            >
              <span>Compare Store Options</span>
            </a>
          </div>
        </div>

        {/* Platform Filter & Cards (useMemo) */}
        <section id="platforms" className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                What We Build for E-Commerce
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Choose the platform model that matches your products, budget, and
                growth plan
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All (3)" },
                { key: "shopify", label: "Shopify Stores" },
                { key: "custom", label: "Custom Web & App" },
                { key: "wordpress", label: "WordPress Stores" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedPlatform(tab.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    selectedPlatform === tab.key
                      ? "bg-[#063e63] text-white border-[#063e63]"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {visibleOffers.map((offer) => (
              <div
                key={offer.id}
                className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-extrabold text-[#063e63] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">
                      {offer.code}
                    </span>
                    <span className="text-[10px] font-bold tracking-wider text-gray-400">
                      {offer.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                    {offer.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                    {offer.description}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 mb-5">
                    {offer.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#063e63] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-3 mb-4 border-t border-gray-100">
                    {offer.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium text-gray-600 bg-[#F8FAFC] border border-gray-200 px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#store-inquiry"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData((prev) => ({
                        ...prev,
                        storeType: offer.title,
                      }));
                    }}
                    className="inline-flex items-center justify-center w-full bg-[#0F172A] hover:bg-[#063e63] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition"
                  >
                    Inquire About {offer.title} →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key E-Commerce Standards */}
        <section className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            Built for Conversion &amp; Scale
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {STORE_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-2xs"
              >
                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* E-Commerce Inquiry Form */}
        <section
          id="store-inquiry"
          className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
        >
          <h2 className="text-2xl font-extrabold tracking-tight mb-2">
            Request an E-Commerce Store Proposal
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            Tell us whether you want a Shopify store, a custom e-commerce
            website &amp; app, or a WordPress store.
          </p>

          {submitted && submittedSummary ? (
            <div className="bg-slate-50 border border-[#063e63]/25 text-[#0F172A] rounded-xl p-5 text-sm space-y-3">
              <p className="font-medium">
                Thank you, <strong>{submittedSummary.name}</strong>. Your
                inquiry for <strong>{submittedSummary.storeType}</strong> has
                been sent.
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
                name="storeType"
                value={formData.storeType}
                onChange={(e) =>
                  setFormData({ ...formData, storeType: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white"
              >
                <option value="Shopify Store">Shopify Store</option>
                <option value="Custom E-Commerce Website & App">
                  Custom E-Commerce Website &amp; App
                </option>
                <option value="WordPress & WooCommerce Store">
                  WordPress &amp; WooCommerce Store
                </option>
              </select>
              <input
                type="text"
                name="businessName"
                placeholder="Brand / Store Name"
                value={formData.businessName}
                onChange={(e) =>
                  setFormData({ ...formData, businessName: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2"
              />
              <textarea
                name="details"
                rows={3}
                placeholder="Share your products, key features, or app requirements"
                value={formData.details}
                onChange={(e) =>
                  setFormData({ ...formData, details: e.target.value })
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
                    {submitting ? "Sending..." : "Request Store Quote"}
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