"use client";

import React from "react";
import Link from "next/link";

const DIVISION_LINKS = [
  { label: "Transportation", href: "/divisions/transportation" },
  {
    label: "Domestic & Commercial Construction",
    href: "/divisions/domestic-and-commercial-construction",
  },
  {
    label: "Software Development",
    href: "/divisions/software-development",
  },
  { label: "Digital Marketing", href: "/divisions/digital-marketing" },
  { label: "E Commerce Solution", href: "/divisions/e-commerce-solution" },
  {
    label: "Immigration Documentation USA Only",
    href: "/divisions/immigration-documentation-usa-only",
  },
];

const SUB_SERVICE_LINKS = [
  {
    label: "24/7 Truck Dispatching",
    href: "/divisions/transportation/24-7-truck-dispatching",
  },
  // {
  //   label: "Uber & Lyft Rental Cars",
  //   href: "/divisions/transportation/uber-and-lift-rental-cars",
  // },
  {
    label: "Construction Estimating",
    href: "/divisions/domestic-and-commercial-construction/estimating",
  },
  {
    label: "Construction Execution",
    href: "/divisions/domestic-and-commercial-construction/construction",
  },
  {
    label: "Construction Management",
    href: "/divisions/domestic-and-commercial-construction/construction-management-services",
  },
  {
    label: "AutoCAD Drafting & As-Builts",
    href: "/divisions/domestic-and-commercial-construction/auto-cad-services",
  },
];

export default function Footer() {

  return (
    <footer className="w-full bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-14 pb-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand & SoftwayHub Execution Note */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                    src="/logoo.webp"
                    width={90}
                    height={90}
                    alt="Meridian Group"
                    className="h-auto w-20 object-contain"
                  />
              <div>
                <span className="text-[#dd1c3f] font-extrabold text-base tracking-tight block leading-none">
                  Meraki Intl Corp
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Multi-Division Operations
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Multi-division operations spanning transportation, domestic and
              commercial construction, software and digital services, and U.S.
              immigration documentation support.
            </p>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 block mb-1">
                TECH EXECUTION PARTNER
              </span>
              <p className="text-slate-300 leading-relaxed">
                Software &amp; digital solutions are engineered by{" "}
                <a
                  href="https://softwayhub.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold underline hover:text-blue-400 transition"
                >
                  SoftwayHub
                </a>{" "}
                in Pakistan.
              </p>
            </div>
          </div>

          {/* 01–06 Divisions */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Core Divisions
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {DIVISION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition inline-flex items-center gap-1.5"
                  >
                    {/* <span className="text-blue-400">→</span> */}
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sub-Services & Quick Access */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Specialized Sub-Routes
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm mb-6">
              {SUB_SERVICE_LINKS.map((sub) => (
                <li key={sub.href}>
                  <Link
                    href={sub.href}
                    className="hover:text-white transition inline-flex items-center gap-1.5"
                  >
                    <span>{sub.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 bg-[#dd1c3f] hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
              >
                <span>All Services Directory</span>
                <span>→</span>
              </Link>
              <a
                href="https://softwayhub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold px-4 py-2 rounded-lg transition"
              >
                <span>SoftwayHub</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Meraki Group. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <Link href="/services" className="hover:text-white transition">
              Services
            </Link>
            <Link href="/contact">
              Contact Us
            </Link>
            <Link href="/about">
              About US
            </Link>
            <Link
              href="/divisions/software-development"
              className="hover:text-white transition"
            >
              SoftwayHub Division
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}