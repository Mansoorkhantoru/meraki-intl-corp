"use client";

import React, { useState } from "react";
import Link from "next/link";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const CAPABILITIES = [
  {
    code: "01",
    title: "Web Development",
    tag: "FAST / MODERN / RESPONSIVE",
    description:
      "High-performance websites built around clear user experience, strong brand presentation, and reliable delivery.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    code: "02",
    title: "Custom Software",
    tag: "BUSINESS / SYSTEMS / SCALE",
    description:
      "Practical custom software and internal web applications built to support scalable business operations.",
    stack: ["Web Apps", "System Architecture", "Cloud"],
  },
  {
    code: "03",
    title: "Frontend Engineering",
    tag: "INTERFACE / PERFORMANCE / UX",
    description:
      "Fast, responsive, and maintainable user interfaces engineered for speed and clarity.",
    stack: ["React", "Next.js", "Angular", "TypeScript"],
  },
  {
    code: "04",
    title: "WordPress & CMS",
    tag: "FLEXIBLE / MANAGEABLE / RELIABLE",
    description:
      "Flexible content platforms that allow teams to manage updates and publish effortlessly.",
    stack: ["WordPress", "Custom CMS", "Content Workflows"],
  },
  {
    code: "05",
    title: "eCommerce",
    tag: "SELL / CONVERT / GROW",
    description:
      "Modern online stores built around product discovery, usability, performance, and smoother checkout.",
    stack: ["WooCommerce", "Shopify", "Custom Checkout"],
  },
  {
    code: "06",
    title: "API Integration",
    tag: "CONNECT / SYNC / EXTEND",
    description:
      "Connected integrations that sync data across platforms, CRMs, payment gateways, and third-party tools.",
    stack: ["REST APIs", "Webhooks", "Data Sync"],
  },
  {
    code: "07",
    title: "Business Automation",
    tag: "SIMPLIFY / AUTOMATE / OPERATE",
    description:
      "Automated workflows that eliminate repetitive manual tasks and streamline day-to-day operations.",
    stack: ["Workflow Engines", "CRM Automation", "Notifications"],
  },
  {
    code: "08",
    title: "SEO & Digital Visibility",
    tag: "DISCOVER / INDEX / GROW",
    description:
      "Technical SEO, structured indexing, and performance optimization to grow organic visibility.",
    stack: ["Technical SEO", "Core Web Vitals", "Analytics"],
  },
];

const SOLUTIONS = [
  {
    code: "01",
    category: "HEALTHCARE / DIGITAL EXPERIENCE",
    title: "Healthcare Platforms",
    description:
      "Digital healthcare experiences designed around clarity, accessibility, and better journeys for patients, professionals, and organizations.",
    tags: ["Healthcare Websites", "Responsive UX", "Digital Systems"],
  },
  {
    code: "02",
    category: "BUSINESS / BRAND / GROWTH",
    title: "Business & Corporate Websites",
    description:
      "Professional digital platforms that help businesses communicate their value, generate opportunities, and build a stronger online presence.",
    tags: ["Corporate Websites", "Lead Generation", "Brand Experience"],
  },
  {
    code: "03",
    category: "ECOMMERCE / SALES / EXPERIENCE",
    title: "eCommerce Experiences",
    description:
      "Modern online shopping experiences built around product discovery, usability, performance, and a smoother path to purchase.",
    tags: ["WooCommerce", "Product UX", "Online Stores"],
  },
  {
    code: "04",
    category: "SOFTWARE / SYSTEMS / AUTOMATION",
    title: "Custom Software & Automation",
    description:
      "Practical digital systems that connect workflows, simplify repetitive processes, and support the way modern businesses operate.",
    tags: ["Web Applications", "API Integration", "Automation"],
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We understand the business, goals, users, and the real problem the product needs to solve.",
  },
  {
    step: "02",
    title: "Strategize",
    description:
      "We define the right approach, project structure, and priorities before development begins.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We shape clear, intuitive digital experiences around the product and its users.",
  },
  {
    step: "04",
    title: "Engineer",
    description:
      "We turn the approved direction into a reliable, responsive, and scalable digital product.",
  },
  {
    step: "05",
    title: "Test",
    description:
      "We validate functionality, responsiveness, performance, and key user journeys before release.",
  },
  {
    step: "06",
    title: "Launch",
    description:
      "We prepare the production environment and move the product into the real world with care.",
  },
  {
    step: "07",
    title: "Improve",
    description:
      "After launch, we continue refining the product as requirements, users, and opportunities evolve.",
  },
];

const AI_FEATURES = [
  { code: "01", title: "AI Chatbots" },
  { code: "02", title: "Website Assistants" },
  { code: "03", title: "Support Automation" },
  { code: "04", title: "Workflow Automation" },
];

const TECH_ECOSYSTEM = [
  {
    code: "01",
    category: "FRONTEND",
    title: "Modern Interfaces",
    description:
      "Fast, responsive, and maintainable experiences built for modern products.",
    items: ["Next.js", "React", "Angular", "TypeScript", "Tailwind"],
  },
  {
    code: "02",
    category: "PLATFORMS",
    title: "Business Platforms",
    description:
      "Flexible platforms for content, commerce, and growing digital operations.",
    items: ["WordPress", "WooCommerce", "Shopify", "CMS"],
  },
  {
    code: "03",
    category: "SYSTEMS",
    title: "Connected Systems",
    description:
      "Integrations and intelligent systems that connect products with business workflows.",
    items: [
      "REST APIs",
      "AI Integrations",
      "Automation",
      "Analytics",
      "Deployment",
    ],
  },
];

const SERVICE_OPTIONS = [
  ...CAPABILITIES.map((c) => c.title),
  "AI & Chatbot Integration",
  "Other / Multiple Services",
];

const INITIAL_FORM_STATE = {
  name: "",
  company: "",
  phone: "",
  email: "",
  service: "Web Development",
  timeline: "",
  details: "",
};

export default function TechAndDigitalDivisionPage() {
  const [formState, setFormState] = useState(INITIAL_FORM_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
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
          subject:
            "New Software & Digital Project Inquiry - Meraki Intl Corp (SoftwayHub)",
          from_name: formState.name,
          replyto: formState.email,
          ...formState,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to submit project inquiry.");
      }

      setSubmitted(true);
      setFormState(INITIAL_FORM_STATE);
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
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans">
      {/* Breadcrumb & Division Partner Bar */}
      <div className="bg-white border-b border-gray-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
            <Link href="/" className="hover:text-[#063e63] font-medium">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-[#063e63] font-medium">
              Services
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#0F172A]">
              Software Development
            </span>
          </div>

          <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#063e63]" />
            <span className="text-[11px] font-bold text-[#063e63]">
              Delivered by{" "}
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://softwayhub.com"
                className="hover:underline"
              >
                SoftwayHub
              </a>{" "}
              (Pakistan Engineering Division)
            </span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#dd1c3f] mb-6 shadow-2xs">
              <span>
                TECH &amp; DIGITAL DIVISION · POWERED BY{" "}
                <a
                  href="https://softwayhub.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  SoftwayHub
                </a>
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.12] mb-6">
              We engineer digital products built to move business forward.
            </h1>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mb-8">
              As the dedicated software and digital engineering arm, our
              Pakistan-based team at{" "}
              <strong className="text-[#0F172A]">SoftwayHub</strong> designs,
              builds, and scales modern websites, custom software, eCommerce
              platforms, and AI automation systems.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#start-project"
                className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-[#dd1c3f] text-white text-sm font-semibold px-6 py-3.5 rounded-lg shadow-sm transition"
              >
                <span>Start a Project</span>
                <span>→</span>
              </a>
              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-[#0F172A] text-sm font-semibold px-6 py-3.5 rounded-lg border border-gray-200 transition"
              >
                <span>Explore Everything We Offer</span>
                <span>↓</span>
              </a>
            </div>

            {/* 3 Pillars */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200/80 max-w-lg">
              <div>
                <span className="text-[11px] font-bold text-[#063e63] block">
                  01 / BUILD
                </span>
                <span className="text-sm font-bold">Digital Products</span>
              </div>
              <div>
                <span className="text-[11px] font-bold text-[#063e63] block">
                  02 / CONNECT
                </span>
                <span className="text-sm font-bold">Modern Systems</span>
              </div>
              <div>
                <span className="text-[11px] font-bold text-[#063e63] block">
                  03 / SHIP
                </span>
                <span className="text-sm font-bold">Real Solutions</span>
              </div>
            </div>
          </div>

          {/* Right Partner & Engineering Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-lg shadow-gray-200/60 border border-gray-200/90">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#dd1c3f] block">
                    EXECUTION PARTNER
                  </span>
                  <h2 className="text-xl font-extrabold text-[#0F172A]">
                    SoftwayHub — Pakistan
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Active Division
                </span>
              </div>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed my-5">
                All software engineering, web platforms, eCommerce systems, and
                AI automations under Meridian Group are executed directly by our
                dedicated engineering team in Pakistan.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {["WEB", "AI", "API", "CLOUD", "ECOMMERCE"].map((badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1 rounded-md bg-[#F8FAFC] border border-gray-200 text-xs font-bold text-[#0F172A]"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <div className="bg-[#F8FAFC] border border-gray-200/80 rounded-xl p-4 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">
                    Engineering Hub
                  </span>
                  <span className="font-bold text-[#0F172A]">
                    Islamabad, Pakistan
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">
                    Core Offerings
                  </span>
                  <span className="font-bold text-[#0F172A]">
                    08 Specialized Practices
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">
                    Delivery Pipeline
                  </span>
                  <span className="font-bold text-[#063e63]">
                    Discover → Build → Scale
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01: What We Build (8 Core Capabilities) */}
      <section
        id="capabilities"
        className="bg-white border-t border-gray-200/80 py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-[#dd1c3f] mb-2">
              WHAT WE BUILD · SOFTWAYHUB CAPABILITIES
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              Complete digital &amp; software services under one roof.
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              From modern web development and custom software to eCommerce,
              integrations, and SEO — everything our tech team delivers for your
              business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITIES.map((item) => (
              <div
                key={item.code}
                className="bg-[#F8FAFC] border border-gray-200 hover:border-[#063e63] rounded-2xl p-6 flex flex-col justify-between transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-extrabold text-[#063e63] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">
                      {item.code}
                    </span>
                    <span className="text-[10px] font-bold tracking-wider text-gray-400 text-right">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-200/70">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-medium text-gray-600 bg-white border border-gray-200 px-2 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02: Industry Solutions */}
      <section
        id="solutions"
        className="border-t border-gray-200/80 py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-[#dd1c3f] mb-2">
              INDUSTRY SOLUTIONS
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              Digital solutions built across industries.
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Tailored digital platforms shaped around real operational
              requirements and measurable business outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SOLUTIONS.map((sol) => (
              <div
                key={sol.code}
                className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#063e63] mb-3">
                    <span>SOLUTION / {sol.code}</span>
                    <span className="text-[11px] text-gray-400">
                      {sol.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                    {sol.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {sol.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {sol.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold text-gray-700 bg-[#F8FAFC] border border-gray-200 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03: AI & Automation */}
      <section className="bg-white border-t border-gray-200/80 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="bg-[#0F172A] text-white rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">
                  AI &amp; AUTOMATION
                </p>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
                  Intelligence built into the way business works.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                  We build AI-powered experiences that automate customer
                  conversations, streamline support, and simplify everyday
                  digital workflows.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {AI_FEATURES.map((ai) => (
                    <div
                      key={ai.code}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-4"
                    >
                      <span className="text-xs font-mono font-bold text-blue-400 block mb-1">
                        {ai.code}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-white">
                        {ai.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>SOFTWAYHUB AI ENGINE</span>
                    <span className="text-emerald-400">READY / 100%</span>
                  </div>
                  <div className="bg-slate-800/80 rounded-xl p-3.5 text-xs text-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block mb-1">
                      CLIENT INQUIRY
                    </span>
                    Can you build a custom platform and automate our workflow?
                  </div>
                  <div className="bg-blue-950/60 border border-blue-800/60 rounded-xl p-3.5 text-xs text-blue-100">
                    <span className="text-[10px] font-bold text-blue-400 block mb-1">
                      SOFTWAYHUB ASSIST
                    </span>
                    Yes — our engineering team handles architecture, UI/UX, AI
                    integration, and full deployment end-to-end.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: 7-Step Delivery Process & Tech Ecosystem */}
      <section className="border-t border-gray-200/80 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#dd1c3f] mb-2">
              DELIVERY PROCESS
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              From idea to launch. Without the chaos.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {PROCESS_STEPS.map((p) => (
              <div
                key={p.step}
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-2xs"
              >
                <span className="w-8 h-8 rounded-lg bg-slate-100 text-[#063e63] text-xs font-extrabold flex items-center justify-center mb-3">
                  {p.step}
                </span>
                <h3 className="text-base font-bold mb-1.5">{p.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          {/* Technology Ecosystem */}
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#dd1c3f] mb-2">
              TECHNOLOGY ECOSYSTEM
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              The right technology for the right product.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TECH_ECOSYSTEM.map((group) => (
              <div
                key={group.code}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs"
              >
                <span className="text-xs font-bold text-[#063e63] block mb-2">
                  {group.code} / {group.category}
                </span>
                <h3 className="text-lg font-bold mb-2">{group.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">
                  {group.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium bg-[#F8FAFC] border border-gray-200 text-gray-700 px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: Project Inquiry Form */}
      <section
        id="start-project"
        className="bg-white border-t border-gray-200/80 py-16 lg:py-24"
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs">
            <p className="text-xs font-bold uppercase tracking-wider text-[#dd1c3f] mb-2">
              START A PROJECT · SOFTWAYHUB
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              Request a Software or Digital Consultation
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-6">
              Tell us what you want to build—website, custom software,
              eCommerce, or AI automation—and our engineering team will follow
              up.
            </p>

            {submitted ? (
              <div className="bg-white border border-[#063e63]/25 text-[#0F172A] rounded-xl p-5 text-sm space-y-3">
                <p className="font-semibold">
                  Your project inquiry has been sent. Our SoftwayHub engineering
                  team will review your requirements and follow up shortly.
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
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  name="company"
                  placeholder="Company / Organization (optional)"
                  value={formState.company}
                  onChange={(e) =>
                    setFormState({ ...formState, company: e.target.value })
                  }
                  className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="Phone / WhatsApp Number"
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState({ ...formState, phone: e.target.value })
                  }
                  className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email Address"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                />
                <select
                  name="service"
                  value={formState.service}
                  onChange={(e) =>
                    setFormState({ ...formState, service: e.target.value })
                  }
                  className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  name="timeline"
                  placeholder="Target Timeline (e.g., 4–6 weeks)"
                  value={formState.timeline}
                  onChange={(e) =>
                    setFormState({ ...formState, timeline: e.target.value })
                  }
                  className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm"
                />
                <textarea
                  name="details"
                  rows={4}
                  required
                  placeholder="Tell us about your project goals, features, or integrations needed"
                  value={formState.details}
                  onChange={(e) =>
                    setFormState({ ...formState, details: e.target.value })
                  }
                  className="bg-white border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm sm:col-span-2"
                />

                {errorMessage && (
                  <div className="sm:col-span-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-[#dd1c3f] font-medium">
                    {errorMessage}
                  </div>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-[#dd1c3f] disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
                  >
                    <span>
                      {submitting ? "Sending..." : "Send Project Inquiry"}
                    </span>
                    <span>→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}