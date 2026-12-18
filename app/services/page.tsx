import React from "react";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";

interface SquareRouteCard {
  code: string;
  category: string;
  title: string;
  description: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
  subBadge?: string;
}

const MAIN_SERVICE_CARDS: SquareRouteCard[] = [
  {
    code: "01",
    category: "Division",
    title: "Transportation ( 24/7 Truck Dispatching )",
    description: " ",
    href: "/divisions/transportation/24-7-truck-dispatching",
    imageSrc: "/services/transportation.webp",
    imageAlt: "Transportation and freight dispatch operations",
  },
  {
    code: "02",
    category: "Division",
    title: "Residential & Commercial Construction",
    description:
      "Estimating, Construction, Construction Management Services & Auto Cad Services.",
    href: "/divisions/domestic-and-commercial-construction",
    imageSrc: "/services/construction.webp",
    imageAlt: "Residential and commercial construction site",
    subBadge: "6 Sub-Services",
  },
  {
    code: "03",
    category: "Division",
    title: "Software Development",
    description:
      "Custom web platforms, APIs, enterprise software, and scalable digital systems.",
    href: "/divisions/software-development",
    imageSrc: "/services/software-development.webp",
    imageAlt: "Software development and engineering workspace",
  },
  {
    code: "04",
    category: "Division",
    title: "Digital Marketing",
    description:
      "Search optimization (SEO), paid campaigns, and B2B/B2C lead generation.",
    href: "/divisions/digital-marketing",
    imageSrc: "/services/digital-marketing.webp",
    imageAlt: "Digital marketing analytics and campaigns",
  },
  {
    code: "05",
    category: "Division",
    title: "E Commerce Solution",
    description:
      "Online storefronts, catalog management, payments, and order workflows.",
    href: "/divisions/e-commerce-solution",
    imageSrc: "/services/e-commerce-solution.webp",
    imageAlt: "E-commerce storefront and order management",
  },
  {
    code: "06",
    category: "Division",
    title: "Immigration Documentation USA Only",
    description:
      "Dedicated US immigration documentation preparation and filing support.",
    href: "/divisions/immigration-documentation-usa-only",
    imageSrc: "/services/immigration-usa.webp",
    imageAlt: "US immigration documentation and compliance",
  },
];

const SUB_SERVICE_CARDS: SquareRouteCard[] = [
  // {
  //   code: "01.a",
  //   category: "Transportation",
  //   title: "24/7 Truck Dispatching",
  //   description:
  //     "Continuous freight load sourcing, route planning, and live carrier dispatch.",
  //   href: "/divisions/transportation/24-7-truck-dispatching",
  // },
  // {
  //   code: "01.b",
  //   category: "Transportation",
  //   title: "Uber and Lift Rental Cars",
  //   description:
  //     "Rideshare-ready vehicles with flexible rental plans and maintenance support.",
  //   href: "/divisions/transportation/uber-and-lift-rental-cars",
  // },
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
  {
    code: "02.e",
    category: "Construction",
    title: "NYC DOB Construction Superintendent Services",
    description:
      "On-site construction supervision for eligible New York City projects, provided by a NYC DOB-registered Construction Superintendent.",
    href: "/divisions/domestic-and-commercial-construction/nyc-dob-construction-superintendent",
  },
  {
    code: "02.f",
    category: "Construction",
    title: "NYC SCA Paperwork Support",
    description:
      "Bid packages, RFIs, submittals, change orders, payment paperwork, and closeout packages for contractors working on NYC school construction projects.",
    href: "/divisions/domestic-and-commercial-construction/nyc-sca-documentation",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] px-6 sm:px-8 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-gray-200/80 mb-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#dd1c3f] mb-2">
              ALL SERVICES DIRECTORY
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Explore  Services
            </h1>
          </div>
          <Link
            href="/"
            className="text-sm font-semibold text-[#dd1c3f] hover:underline"
          >
            ← Back to Home
          </Link>
        </div>

        {/* Section 1: 6 Main Divisions (Square Cards with WebP Images) */}
       
          <div className="mb-16">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-5">
              Main Divisions (01 – 06)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MAIN_SERVICE_CARDS.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group bg-white border border-gray-200 hover:border-[#1D63DC] rounded-2xl p-5 flex flex-col justify-between shadow-2xs hover:shadow-md transition overflow-hidden"
                >
                  <div>
                    {/* WebP Image Banner */}
                    {card.imageSrc && (
                      <div className="relative h-40 w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
                        <img
                          src={card.imageSrc}
                          alt={card.imageAlt ?? card.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-2.5 left-2.5 w-8 h-8 rounded-lg bg-white/95 text-[#dd1c3f] text-xs font-extrabold flex items-center justify-center shadow-2xs">
                          {card.code}
                        </span>
                        {card.subBadge && (
                          <span className="absolute top-2.5 right-2.5 text-[11px] font-semibold text-[#dd1c3f] bg-white/95 border border-blue-100 px-2.5 py-0.5 rounded-full shadow-2xs">
                            {card.subBadge}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Title & Summary */}
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] group-hover:text-[#1D63DC] transition mb-2">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                      {card.description}
                    </p>
                  </div>

                  {/* Bottom Action */}
                  <div className="pt-3 mt-4 border-t border-gray-100 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#dd1c3f]">
                    <span>Open Division</span>
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        
      </div>
    </main>
  );
}