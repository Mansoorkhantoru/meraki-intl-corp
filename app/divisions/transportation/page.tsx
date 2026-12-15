import React from "react";
import Link from "next/link";

export default function TransportationPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] px-6 sm:px-8 py-14 lg:py-20">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-sm font-semibold text-[#1D63DC] hover:underline">
          ← Back to Divisions
        </Link>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 mt-5 shadow-2xs">
          <h1 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Transportation
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mb-6">
            24/7 Truck Dispatching, Uber and Lift Rental Cars.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/divisions/transportation/24-7-truck-dispatching"
              className="p-4 rounded-xl bg-[#F8FAFC] border border-gray-200 hover:border-[#1D63DC] transition"
            >
              <span className="text-xs font-bold text-[#1D63DC]">a.</span>
              <h2 className="text-base font-bold mt-1">24/7 Truck Dispatching</h2>
            </Link>

            <Link
              href="/divisions/transportation/uber-and-lift-rental-cars"
              className="p-4 rounded-xl bg-[#F8FAFC] border border-gray-200 hover:border-[#1D63DC] transition"
            >
              <span className="text-xs font-bold text-[#1D63DC]">b.</span>
              <h2 className="text-base font-bold mt-1">Uber and Lift Rental Cars</h2>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}