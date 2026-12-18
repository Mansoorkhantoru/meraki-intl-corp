"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface SubRouteLink {
  label: string;
  title: string;
  description: string;
  href: string;
}

interface DivisionCardItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  summary: string;
  href: string;
  subItems?: SubRouteLink[];
}

const DIVISIONS: DivisionCardItem[] = [
  {
    id: "transportation",
    number: "01",
    title: "Transportation ( 24/7 Truck Dispatching )",
    // subtitle: "24/7 Truck Dispatching",
    summary:
      "Round-the-clock fleet dispatch and commercial/personal vehicle rental operations managed under strict SLA timelines.",
    href: "/divisions/transportation/24-7-truck-dispatching",
   
  },
  {
    id: "construction",
    number: "02",
    title: "Residential  & Commercial Construction",
    subtitle: "4 Specialized Engineering & Contracting Practices",
    summary:
      "End-to-end residential and commercial construction delivery—from quantity takeoff and CAD drafting to on-site project management.",
    href: "/divisions/domestic-and-commercial-construction",
    subItems: [
      {
        label: "a",
        title: "Estimating",
        description:
          "Detailed quantity takeoffs, material & labor cost breakdowns, and pre-bid budgeting.",
        href: "/divisions/domestic-and-commercial-construction/estimating",
      },
      {
        label: "b",
        title: "Construction",
        description:
          "Turnkey domestic and commercial building execution, structural build-outs, and site contracting.",
        href: "/divisions/domestic-and-commercial-construction/construction",
      },
      {
        label: "c",
        title: "Construction Management Services",
        description:
          "Schedule control, subcontractor coordination, quality assurance, and budget oversight.",
        href: "/divisions/domestic-and-commercial-construction/construction-management-services",
      },
      {
        label: "d",
        title: "Auto Cad Services (Drafting, As-Builts etc.)",
        description:
          "Architectural & MEP 2D/3D CAD drafting, permit drawings, and as-built documentation.",
        href: "/divisions/domestic-and-commercial-construction/auto-cad-services",
      },{
        label: "e",
        title: "NYC DOB Construction Superintendent Services",
        description:
          "On-site construction supervision for eligible New York City projects, provided by a NYC DOB-registered Construction Superintendent.",
        href: "/divisions/domestic-and-commercial-construction/nyc-dob-construction-superintendent",
      },
      {
        label: "f",
        title: "NYC SCA Paperwork Support",
        description:
          "Bid packages, RFIs, submittals, change orders, payment paperwork, and closeout packages for contractors working on NYC school construction projects.",
        href: "/divisions/domestic-and-commercial-construction/nyc-sca-documentation",
      },
    ],
  },
  {
    id: "software-development",
    number: "03",
    title: "Software Development",
    summary:
      "Custom enterprise web applications, cloud-native APIs, SaaS platforms, and scalable digital systems.",
    href: "/divisions/software-development",
  },
  {
    id: "digital-marketing",
    number: "04",
    title: "Digital Marketing",
    summary:
      "Data-driven B2B and B2C growth campaigns, search engine optimization (SEO), and lead generation.",
    href: "/divisions/digital-marketing",
  },
  {
    id: "ecommerce-solution",
    number: "05",
    title: "E Commerce Solution",
    summary:
      "High-converting online storefronts, checkout flows, payment integrations, and inventory management.",
    href: "/divisions/e-commerce-solution",
  },
  {
    id: "immigration-usa",
    number: "06",
    title: "Immigration Documentation USA Only",
    summary:
      "Dedicated US immigration paperwork preparation, petition documentation support, and compliance filing assistance.",
    href: "/divisions/immigration-documentation-usa-only",
  },
];

const DivisionsSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleSubItems = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="divisions"
      className="relative w-full overflow-hidden border-t border-gray-200/70 py-16 lg:py-24"
    >
      {/* Blurred Background Image Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/divisions-bg.jpg"
          alt=""
          className="h-full w-full object-cover scale-105 blur-[5px] opacity-90"
        />
        <div className="absolute inset-0 bg-white/75" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-gray-200/80">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#063e63] mb-2">
              SERVICES &amp; CAPABILITIES
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#dd1c3f] tracking-tight">
               Specialized services
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 font-medium">
            Click any services button to open its page
          </p>
        </div>

        {/* 6 Main Divisions with Individual Route Buttons */}
        <div className="mt-8 space-y-4">
          {DIVISIONS.map((service) => {
            const isOpen = openId === service.id;
            const hasSubItems = Boolean(
              service.subItems && service.subItems.length > 0
            );

            return (
              <div
                key={service.id}
                className={`rounded-xl border transition-all duration-300 overflow-hidden backdrop-blur-xs ${
                  isOpen
                    ? "border-[#1D63DC] bg-white/95 shadow-md shadow-blue-900/5"
                    : "border-gray-200/90 bg-white/85 hover:bg-white/95 hover:border-gray-300"
                }`}
              >
                {/* Top Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5">
                  {/* Left: Number + Title */}
                  <div className="flex items-center gap-4">
                    {/* <span className="w-9 h-9 rounded-lg bg-white border border-gray-200 text-[#dd1c3f] text-xs font-bold flex items-center justify-center shrink-0">
                      {service.number}
                    </span> */}

                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                        {service.title}
                      </h3>
                      {service.subtitle && (
                        <p className="text-xs text-gray-500 mt-0.5">
                          {service.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right: Sub-services toggle (if any) + Dedicated Route Button */}
                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    {hasSubItems && (
                      <button
                        type="button"
                        onClick={() => toggleSubItems(service.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#dd1c3f] bg-blue-50 hover:bg-blue-100 border border-blue-100 px-3 py-2 rounded-lg transition cursor-pointer"
                      >
                        <span> Sub-services</span>
                        <svg
                          className={`w-3.5 h-3.5 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                    )}

                    {/* Apna Dedicated Route Button */}
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 bg-[#063e63] hover:bg-[#b03923] text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg shadow-2xs transition"
                    >
                      <span>Open Page</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>

                {/* Expandable Sub-Services with Their Own Route Buttons */}
                <AnimatePresence initial={false}>
                  {isOpen && hasSubItems && (
                    <motion.div
                      key="sub-routes"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 pb-6 pt-3 border-t border-gray-100">
                        <p className="text-xs sm:text-sm text-gray-600 mb-4">
                          {service.summary}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {service.subItems!.map((sub) => (
                            <div
                              key={sub.href}
                              className="bg-[#F8FAFC] border border-gray-200/90 rounded-xl p-4 flex flex-col justify-between gap-4"
                            >
                              <div>
                                <div className="flex items-center gap-2.5 mb-1.5">
                                  <span className="w-6 h-6 rounded-md bg-blue-100 text-[#dd1c3f] text-xs font-bold flex items-center justify-center uppercase shrink-0">
                                    {sub.label}
                                  </span>
                                  <h4 className="text-sm font-bold text-[#0F172A]">
                                    {sub.title}
                                  </h4>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed pl-8.5">
                                  {sub.description}
                                </p>
                              </div>

                              {/* Sub-Service Apna Route Button */}
                              <div className="pl-8.5">
                                <Link
                                  href={sub.href}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#dd1c3f] hover:text-blue-800 bg-white border border-gray-200 hover:border-[#1D63DC] px-3 py-1.5 rounded-md transition"
                                >
                                  <span>View {sub.title}</span>
                                  <span>→</span>
                                </Link>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DivisionsSection;