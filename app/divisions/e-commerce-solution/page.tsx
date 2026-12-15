"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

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

export default function EcommerceSolutionPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    storeType: "Shopify Store",
    businessName: "",
    details: "",
  });

  const visibleOffers = useMemo(() => {
    if (selectedPlatform === "all") return ECOMMERCE_OFFERS;
    return ECOMMERCE_OFFERS.filter(
      (offer) => offer.platformType === selectedPlatform
    );
  }, [selectedPlatform]);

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
            E-Commerce Solution
          </span>
        </div>

        {/* Hero Section */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-3.5 py-1 text-xs font-bold text-[#1D63DC] mb-4">
            <span>
              E-COMMERCE DIVISION · ENGINEERED WITH{" "}
              <a
                href="https://softwayhub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-blue-800"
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
              className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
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
                      ? "bg-[#1D63DC] text-white border-[#1D63DC]"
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
                    <span className="text-xs font-extrabold text-[#1D63DC] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md">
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
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D63DC] mt-1.5 shrink-0" />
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
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        storeType: offer.title,
                      }))
                    }
                    className="inline-flex items-center justify-center w-full bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition"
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

          {submitted ? (
            <div className="bg-blue-50 border border-blue-200 text-[#0F172A] rounded-xl p-5 text-sm font-medium">
              Thank you, <strong>{formData.name}</strong>. Your inquiry for{" "}
              <strong>{formData.storeType}</strong> has been received.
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
                placeholder="Brand / Store Name"
                value={formData.businessName}
                onChange={(e) =>
                  setFormData({ ...formData, businessName: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2"
              />
              <textarea
                rows={3}
                placeholder="Share your products, key features, or app requirements"
                value={formData.details}
                onChange={(e) =>
                  setFormData({ ...formData, details: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2 lg:col-span-3"
              />
              <div className="sm:col-span-2 lg:col-span-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
                >
                  <span>Request Store Quote</span>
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