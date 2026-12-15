"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

const DISPATCH_SERVICES = [
  {
    title: "Load Search & Booking",
    description:
      "We find freight matching your equipment, preferred lanes, and availability—and confirm the load with you before booking.",
  },
  {
    title: "Rate Negotiation",
    description:
      "We negotiate rates with brokers on your behalf and review rate, mileage, and load terms with you prior to booking.",
  },
  {
    title: "Pickup & Delivery Coordination",
    description:
      "We confirm pickup/delivery appointments and keep brokers, shippers, and drivers aligned on schedule updates.",
  },
  {
    title: "Load Paperwork",
    description:
      "We organize rate confirmations, bills of lading (BOL), and proof-of-delivery (POD) documents cleanly.",
  },
  {
    title: "Detention & Layover Requests",
    description:
      "We help document qualifying delays and submit detention or layover requests to brokers when applicable.",
  },
  {
    title: "Non-Forced Dispatch & Route Support",
    description:
      "You stay in control of your lanes and schedule while we reduce empty miles and handle 24/7 dispatch coordination.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Tell us about your truck",
    description:
      "Share your equipment type, fleet/truck count, home base, preferred lanes, and next available date.",
  },
  {
    step: "02",
    title: "Review your load options",
    description:
      "We share rate, mileage, and appointment details transparently so you decide what fits your operation.",
  },
  {
    step: "03",
    title: "Get support through delivery",
    description:
      "Once approved, we handle booking, status coordination, and load paperwork through delivery.",
  },
];

const EQUIPMENT_OPTIONS = [
  "Dry Van",
  "Reefer",
  "Flatbed",
  "Step Deck",
  "Hotshot",
  "Box Truck",
  "Power Only",
];

const PRICING_TIERS = [
  {
    name: "Owner-Operator / Single Truck",
    model: "Percentage of Gross Load",
    summary:
      "Built for owner-operators and independent carriers who want load booking, rate negotiation, and paperwork support without long-term lock-in.",
    highlights: [
      "Load search & broker rate negotiation",
      "Pickup/delivery & paperwork handling",
      "Transparent percentage structure",
    ],
  },
  {
    name: "Small & Growing Fleets",
    model: "Multi-Truck / Fleet Dispatch",
    summary:
      "Structured dispatch and coordination for carriers running multiple trucks across regional or OTR lanes.",
    highlights: [
      "Multi-truck lane & schedule coordination",
      "Detention/layover & document tracking",
      "Dedicated dispatch communication",
    ],
  },
  {
    name: "Custom / Freight Quote",
    model: "Tailored Scope & Lanes",
    summary:
      "For specialized equipment, dedicated lanes, or specific operational requirements—request a direct callback or quote.",
    highlights: [
      "Equipment-specific lane planning",
      "Custom onboarding & setup review",
      "Direct manager callback",
    ],
  },
];

export default function TruckDispatchingPage() {
  const [selectedEquipment, setSelectedEquipment] = useState<string>("All");
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    mcOrDot: "",
    equipment: "Dry Van",
    truckCount: "1",
    homeBase: "",
    preferredLanes: "",
    availableDate: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const filteredEquipment = useMemo(() => {
    if (selectedEquipment === "All") return EQUIPMENT_OPTIONS;
    return EQUIPMENT_OPTIONS.filter((eq) => eq === selectedEquipment);
  }, [selectedEquipment]);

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
            24/7 Truck Dispatching
          </span>
        </div>

        {/* Hero Card */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-2xs mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D63DC] mb-2">
            TRANSPORTATION DIVISION · 24/7 TRUCK DISPATCHING
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight mb-4">
            Truck Dispatch Services for Owner-Operators &amp; Fleets
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl mb-8">
            Find profitable loads, negotiate rates, coordinate pickups and
            deliveries, and stay organized on load paperwork—so you can focus on
            driving and running your trucks smoothly.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#request-dispatch"
              className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
            >
              <span>Request Dispatch Services</span>
              <span>→</span>
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-[#0F172A] text-sm font-semibold px-6 py-3 rounded-lg border border-gray-200 transition"
            >
              <span>View Pricing Structure</span>
            </a>
          </div>
        </div>

        {/* Dispatch Services Grid */}
        <section className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            Our Dispatch Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DISPATCH_SERVICES.map((service) => (
              <div
                key={service.title}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-2xs"
              >
                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-2xs"
              >
                <span className="inline-block text-xs font-extrabold text-[#1D63DC] bg-blue-50 px-2.5 py-1 rounded-md mb-3">
                  STEP {item.step}
                </span>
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

        {/* Equipment Filter & Supported Types */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs mb-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Equipment &amp; Trailer Types
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Filter supported equipment categories
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", ...EQUIPMENT_OPTIONS].map((eq) => (
                <button
                  key={eq}
                  type="button"
                  onClick={() => setSelectedEquipment(eq)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    selectedEquipment === eq
                      ? "bg-[#1D63DC] text-white border-[#1D63DC]"
                      : "bg-[#F8FAFC] text-gray-700 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {eq}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {filteredEquipment.map((eq) => (
              <span
                key={eq}
                className="px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-gray-200 text-xs sm:text-sm font-bold text-[#0F172A]"
              >
                {eq}
              </span>
            ))}
          </div>
        </section>

        {/* Pricing Plans */}
        <section id="pricing" className="mb-14">
          <h2 className="text-2xl font-extrabold tracking-tight mb-6">
            Dispatch Pricing &amp; Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <span className="text-xs font-bold text-[#1D63DC] block mb-1">
                    {tier.model}
                  </span>
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                    {tier.summary}
                  </p>
                  <ul className="space-y-2 text-xs text-gray-700 mb-6">
                    {tier.highlights.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D63DC]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#request-dispatch"
                  className="inline-flex items-center justify-center bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition"
                >
                  Request a Callback →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Request Dispatch Services Form */}
        <section
          id="request-dispatch"
          className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
        >
          <h2 className="text-2xl font-extrabold tracking-tight mb-2">
            Request Dispatch Services
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-6">
            Share your carrier and truck details below to request a callback.
          </p>

          {submitted ? (
            <div className="bg-blue-50 border border-blue-200 text-[#0F172A] rounded-xl p-5 text-sm font-medium">
              Your dispatch request has been recorded. Our team will review your
              equipment and lane details and follow up shortly.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Carrier Company"
                value={formState.company}
                onChange={(e) =>
                  setFormState({ ...formState, company: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number"
                value={formState.phone}
                onChange={(e) =>
                  setFormState({ ...formState, phone: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="MC or USDOT Number (if applicable)"
                value={formState.mcOrDot}
                onChange={(e) =>
                  setFormState({ ...formState, mcOrDot: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <select
                value={formState.equipment}
                onChange={(e) =>
                  setFormState({ ...formState, equipment: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white"
              >
                {EQUIPMENT_OPTIONS.map((eq) => (
                  <option key={eq} value={eq}>
                    {eq}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Number of Trucks"
                value={formState.truckCount}
                onChange={(e) =>
                  setFormState({ ...formState, truckCount: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Home Base"
                value={formState.homeBase}
                onChange={(e) =>
                  setFormState({ ...formState, homeBase: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Preferred Lanes & Next Available Date"
                value={formState.preferredLanes}
                onChange={(e) =>
                  setFormState({ ...formState, preferredLanes: e.target.value })
                }
                className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
              />

              <div className="sm:col-span-2 lg:col-span-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#1D63DC] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
                >
                  <span>Request a Callback</span>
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