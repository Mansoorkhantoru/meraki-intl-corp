import React from "react";
import Link from "next/link";

const SUB_PAGES = [
  {
    code: "a",
    title: "Estimating",
    href: "/divisions/domestic-and-commercial-construction/estimating",
  },
  {
    code: "b",
    title: "Construction",
    href: "/divisions/domestic-and-commercial-construction/construction",
  },
  {
    code: "c",
    title: "Construction Management Services",
    href: "/divisions/domestic-and-commercial-construction/construction-management-services",
  },
  {
    code: "d",
    title: "Auto Cad Services (Drafting, As-Builts etc.)",
    href: "/divisions/domestic-and-commercial-construction/auto-cad-services",
  },
  {
    code: "e",
    title: "NYC DOB Construction Superintendent Services",
    href: "/divisions/domestic-and-commercial-construction/nyc-dob-construction-superintendent",
  },
  {
    code: "f",
    title: "NYC SCA Paperwork Support",
    href: "/divisions/domestic-and-commercial-construction/nyc-sca-documentation",
  },
];

export default function ConstructionDivisionPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] px-6 sm:px-8 py-14 lg:py-20">
      <div className="max-w-4xl mx-auto">
        <Link href="/services" className="text-sm font-semibold text-[#1D63DC] hover:underline">
          ← Back to Service
        </Link>
       
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 mt-5 shadow-2xs">
          <h1 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Residential and Commercial Construction
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mb-6">
            Select a sub-service below:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SUB_PAGES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-gray-200 hover:border-[#1D63DC] transition"
              >
                <span className="text-xs font-bold text-[#1D63DC]">
                  {item.code}.
                </span>
                <h2 className="text-base font-bold mt-1">{item.title}</h2>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}