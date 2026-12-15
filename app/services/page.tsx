import React from "react";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";
interface SquareRouteCard {
  code: string;
  category: string;
  title: string;
  description: string;
  href: string;
  subBadge?: string;
}

const MAIN_SERVICE_CARDS: SquareRouteCard[] = [
  {
    code: "01",
    category: "Division",
    title: "Transportation",
    description: "24/7 Truck Dispatching, Uber and Lift Rental Cars.",
    href: "/divisions/transportation",
    subBadge: "2 Sub-Services",
  },
  {
    code: "02",
    category: "Division",
    title: "Domestic and Commercial Construction",
    description:
      "Estimating, Construction, Construction Management Services & Auto Cad Services.",
    href: "/divisions/domestic-and-commercial-construction",
    subBadge: "4 Sub-Services",
  },
  {
    code: "03",
    category: "Division",
    title: "Software Development",
    description:
      "Custom web platforms, APIs, enterprise software, and scalable digital systems.",
    href: "/divisions/software-development",
  },
  {
    code: "04",
    category: "Division",
    title: "Digital Marketing",
    description:
      "Search optimization (SEO), paid campaigns, and B2B/B2C lead generation.",
    href: "/divisions/digital-marketing",
  },
  {
    code: "05",
    category: "Division",
    title: "E Commerce Solution",
    description:
      "Online storefronts, catalog management, payments, and order workflows.",
    href: "/divisions/e-commerce-solution",
  },
  {
    code: "06",
    category: "Division",
    title: "Immigration Documentation USA Only",
    description:
      "Dedicated US immigration documentation preparation and filing support.",
    href: "/divisions/immigration-documentation-usa-only",
  },
];

const SUB_SERVICE_CARDS: SquareRouteCard[] = [
  {
    code: "01.a",
    category: "Transportation",
    title: "24/7 Truck Dispatching",
    description:
      "Continuous freight load sourcing, route planning, and live carrier dispatch.",
    href: "/divisions/transportation/24-7-truck-dispatching",
  },
  {
    code: "01.b",
    category: "Transportation",
    title: "Uber and Lift Rental Cars",
    description:
      "Rideshare-ready vehicles with flexible rental plans and maintenance support.",
    href: "/divisions/transportation/uber-and-lift-rental-cars",
  },
  {
    code: "02.a",
    category: "Construction",
    title: "Estimating",
    description:
      "Detailed quantity takeoffs, material & labor pricing, and pre-bid budgets.",
    href: "/divisions/domestic-and-commercial-construction/estimating",
  },
  {
    code: "02.b",
    category: "Construction",
    title: "Construction",
    description:
      "Turnkey domestic and commercial contracting, structural work, and site execution.",
    href: "/divisions/domestic-and-commercial-construction/construction",
  },
  {
    code: "02.c",
    category: "Construction",
    title: "Construction Management Services",
    description:
      "Schedule control, trade coordination, quality oversight, and budget tracking.",
    href: "/divisions/domestic-and-commercial-construction/construction-management-services",
  },
  {
    code: "02.d",
    category: "Construction",
    title: "Auto Cad Services (Drafting, As-Builts etc.)",
    description:
      "2D/3D CAD drafting, permit drawings, and verified as-built documentation.",
    href: "/divisions/domestic-and-commercial-construction/auto-cad-services",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] px-6 sm:px-8 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-gray-200/80 mb-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D63DC] mb-2">
              ALL SERVICES DIRECTORY
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Explore Divisions &amp; Services
            </h1>
          </div>
          <Link
            href="/"
            className="text-sm font-semibold text-[#1D63DC] hover:underline"
          >
            ← Back to Home
          </Link>
        </div>

        {/* Section 1: 6 Main Divisions (Square Cards) */}
        <RevealOnScroll>
          <div className="mb-16">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-5">
              Main Divisions (01 – 06)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MAIN_SERVICE_CARDS.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group bg-white border border-gray-200 hover:border-[#1D63DC] rounded-2xl p-6 aspect-square flex flex-col justify-between shadow-2xs hover:shadow-md transition"
                >
                  {/* Top Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D63DC] text-sm font-extrabold flex items-center justify-center">
                      {card.code}
                    </span>
                    {card.subBadge && (
                      <span className="text-[11px] font-semibold text-[#1D63DC] bg-blue-50/70 border border-blue-100 px-2.5 py-1 rounded-full">
                        {card.subBadge}
                      </span>
                    )}
                  </div>

                  {/* Middle Title & Summary */}
                  <div className="my-4">
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] group-hover:text-[#1D63DC] transition mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                      {card.description}
                    </p>
                  </div>

                  {/* Bottom Action */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#1D63DC]">
                    <span>Open Division</span>
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </RevealOnScroll>
        <RevealOnScroll>
        {/* Section 2: Direct Sub-Services (Square Cards) */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-5">
            Specialized Sub-Services (Direct Access)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUB_SERVICE_CARDS.map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                className="group bg-white border border-gray-200 hover:border-[#1D63DC] rounded-2xl p-6 aspect-square flex flex-col justify-between shadow-2xs hover:shadow-md transition"
              >
                {/* Top Row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#0F172A] text-white text-xs font-bold">
                    {sub.code}
                  </span>
                  <span className="text-[11px] font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                    {sub.category}
                  </span>
                </div>

                {/* Middle Title & Summary */}
                <div className="my-4">
                  <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#1D63DC] transition mb-2.5">
                    {sub.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {sub.description}
                  </p>
                </div>

                {/* Bottom Action */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#1D63DC]">
                  <span>View Service Page</span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        </RevealOnScroll>
      </div>
    </main>
  );
}
