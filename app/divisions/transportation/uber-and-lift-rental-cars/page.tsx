"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

interface VehicleTier {
  id: string;
  category: "economy" | "comfort" | "xl";
  name: string;
  examples: string;
  eligibility: string;
  features: string[];
}

const VEHICLE_TIERS: VehicleTier[] = [
  {
    id: "standard-sedan",
    category: "economy",
    name: "Standard Rideshare Sedan",
    examples: "Toyota Corolla, Honda Civic, Hyundai Elantra (4-Door)",
    eligibility: "UberX & Standard Lyft Eligible",
    features: [
      "4 independently opening doors & 5 seatbelts",
      "Fuel-efficient daily city & airport driving",
      "Current multi-point safety inspection",
    ],
  },
  {
    id: "comfort-hybrid",
    category: "comfort",
    name: "Midsize & Hybrid Comfort",
    examples: "Toyota Camry, Honda Accord, Toyota Prius",
    eligibility: "UberX, Uber Comfort & Lyft Eligible",
    features: [
      "Extra rear legroom & lower fuel expense",
      "Clean title & well-maintained climate control",
      "Ideal for full-time weekly drivers",
    ],
  },
  {
    id: "suv-xl",
    category: "xl",
    name: "7-Passenger SUV / Minivan",
    examples: "Toyota Highlander, Honda Odyssey, Chrysler Pacifica",
    eligibility: "UberXL, Lyft XL & Airport Group Trips",
    features: [
      "Seats up to 6 passengers + driver (7 seatbelts)",
      "Large luggage capacity for airport & group rides",
      "Higher fare tier eligibility",
    ],
  },
];

const INCLUDED_BENEFITS = [
  {
    title: "Rideshare Insurance Coverage",
    description:
      "Commercial rideshare rental coverage structured for active Uber and Lyft drivers, with clear deductible terms upfront.",
  },
  {
    title: "Routine Maintenance Included",
    description:
      "Scheduled oil changes, brake checks, tire rotations, and standard wear-and-tear maintenance handled without surprise repair bills.",
  },
  {
    title: "24/7 Roadside Assistance",
    description:
      "Round-the-clock towing, flat-tire, battery, and lockout support so you minimize downtime on the road.",
  },
  {
    title: "Inspection & Platform Documents",
    description:
      "Vehicles come with valid registration, insurance documentation, and current inspection records needed for driver onboarding.",
  },
];

const DRIVER_REQUIREMENTS = [
  "Valid U.S. driver's license in good standing",
  "Active or approved Uber / Lyft driver account (background check cleared)",
  "Minimum driver age requirement met for your city/state (typically 21–25+)",
  "Valid payment card & refundable security deposit (where applicable)",
];

const HOW_RENTAL_WORKS = [
  {
    step: "01",
    title: "Share Your Driver & City Details",
    description:
      "Tell us which city you drive in, whether you drive for Uber, Lyft, or both, and your preferred vehicle class.",
  },
  {
    step: "02",
    title: "Verify Eligibility & Weekly Terms",
    description:
      "We confirm vehicle availability, weekly rate terms, mileage rules, and insurance coverage before pickup.",
  },
  {
    step: "03",
    title: "Pick Up & Go Online",
    description:
      "Complete your rental agreement, receive your vehicle documents, upload them to your driver app, and start accepting rides.",
  },
];

export default function UberLiftRentalCarsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    cityState: "",
    platform: "Uber & Lyft",
    vehicleType: "Standard Rideshare Sedan",
    startDate: "",
  });

  const filteredVehicles = useMemo(() => {
    if (selectedCategory === "all") return VEHICLE_TIERS;
    return VEHICLE_TIERS.filter((v) => v.category === selectedCategory);
  }, [selectedCategory]);

  const handleSubmit = (e: React.FormEvent) => {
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
          <Link
            href="/divisions/transportation"
            className="hover:text-[#1D63DC] font-medium"
          >
            Transportation
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#0F172A]">
            Uber and Lyft Rental Cars
          </span>
        </div>

        {/* Hero Section */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D63DC] mb-2">
            TRANSPORTATION DIVISION · RIDESHARE FLEET RENTALS
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight mb-4">
            Uber &amp; Lyft Ready Rental Cars for Rideshare Drivers
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl mb-8">
            Need a reliable, platform-ready vehicle without long-term auto loan
            commitments? Rent clean, inspected 4-door sedans, hybrids, and XL
            vehicles with flexible weekly terms, maintenance support, and
            rideshare-ready documentation.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#reserve-car"
              className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
            >
              <span>Check Car Availability</span>
              <span>→</span>
            </a>
            <a
              href="#vehicles"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-[#0F172A] text-sm font-semibold px-6 py-3 rounded-lg border border-gray-200 transition"
            >
              <span>Explore Vehicle Options</span>
            </a>
          </div>
        </div>

        {/* Vehicle Categories (with useMemo filter) */}
        <section id="vehicles" className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                Rideshare Vehicle Options
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Clean-title, 4-door vehicles maintained to meet Uber &amp; Lyft
                standards
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Vehicles" },
                { key: "economy", label: "UberX / Standard" },
                { key: "comfort", label: "Comfort / Hybrid" },
                { key: "xl", label: "UberXL / SUV" },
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredVehicles.map((car) => (
              <div
                key={car.id}
                className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold text-[#1D63DC] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md mb-3">
                    {car.eligibility}
                  </span>
                  <h3 className="text-lg font-bold text-[#0F172A] mb-1">
                    {car.name}
                  </h3>
                  <p className="text-xs font-medium text-gray-500 mb-4">
                    {car.examples}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-gray-600 mb-6">
                    {car.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D63DC] mt-1.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#reserve-car"
                  className="inline-flex items-center justify-center bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition"
                >
                  Request This Category →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* What's Included */}
        <section className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            What&apos;s Included With Your Rental
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {INCLUDED_BENEFITS.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-2xs"
              >
                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works + Driver Requirements */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
          <div className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs">
            <h2 className="text-xl font-extrabold tracking-tight mb-5">
              How Renting Works
            </h2>
            <div className="space-y-5">
              {HOW_RENTAL_WORKS.map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-lg bg-blue-50 text-[#1D63DC] text-xs font-extrabold flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight mb-2">
                Driver Requirements
              </h2>
              <p className="text-xs text-gray-500 mb-5">
                Standard onboarding checklist before vehicle pickup
              </p>
              <ul className="space-y-3 text-xs sm:text-sm text-gray-700">
                {DRIVER_REQUIREMENTS.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#1D63DC] mt-1.5 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-[11px] text-gray-400 mt-6 pt-4 border-t border-gray-100">
              Note: Vehicle eligibility, model-year cutoffs, and local permits
              depend on your operating city and platform rules.
            </p>
          </div>
        </section>

        {/* Booking / Availability Inquiry Form */}
        <section
          id="reserve-car"
          className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
        >
          <h2 className="text-2xl font-extrabold tracking-tight mb-2">
            Request a Rideshare Rental Car
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            Fill out your details and our fleet coordinator will confirm
            availability, weekly rates, and pickup steps.
          </p>

          {submitted ? (
            <div className="bg-blue-50 border border-blue-200 text-[#0F172A] rounded-xl p-5 text-sm font-medium">
              Thank you! Your rental inquiry has been received. Our team will
              contact you with available vehicles and weekly terms.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                placeholder="City & State (where you drive)"
                value={formData.cityState}
                onChange={(e) =>
                  setFormData({ ...formData, cityState: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <select
                value={formData.platform}
                onChange={(e) =>
                  setFormData({ ...formData, platform: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white"
              >
                <option value="Uber & Lyft">Uber &amp; Lyft</option>
                <option value="Uber Only">Uber Only</option>
                <option value="Lyft Only">Lyft Only</option>
              </select>
              <select
                value={formData.vehicleType}
                onChange={(e) =>
                  setFormData({ ...formData, vehicleType: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white"
              >
                {VEHICLE_TIERS.map((v) => (
                  <option key={v.id} value={v.name}>
                    {v.name}
                  </option>
                ))}
              </select>

              <div className="sm:col-span-2 lg:col-span-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
                >
                  <span>Request Availability &amp; Rates</span>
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