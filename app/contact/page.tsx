"use client";

import React, { useState } from "react";

const DIVISIONS = [
  "Software Development",
  "E-Commerce Solution",
  "Digital Marketing",
  "Immigration Documentation USA Only",
  "Domestic and Commercial Construction",
  "Transportation",
  "Webform",
] as const;

type Division = (typeof DIVISIONS)[number];

const CONTACT_DETAILS = {
  company: "Meraki Intl Corp",
  addressDisplay: "28 Maple Pl #501, Manhasset, NY 11030",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=28+Maple+Pl+%23501,+Manhasset,+NY+11030",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=28+Maple+Pl+%23501,+Manhasset,+NY+11030&output=embed",
  phoneDisplay: "+1 (716) 431-8173",
  phoneHref: "tel:+17164318173",
  email: "info@merakiintlcorp.com",
  emailHref: "mailto:info@merakiintlcorp.com",
} as const;

export default function ContactUsPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [division, setDivision] = useState<Division>(DIVISIONS[0]);
  const [description, setDescription] = useState("");

  const [copiedField, setCopiedField] = useState<
    "phone" | "email" | "address" | null
  >(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (
    value: string,
    field: "phone" | "email" | "address"
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setError("Could not copy to clipboard.");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
      if (!accessKey) {
        throw new Error("Web3Forms access key is missing in .env.local");
      }

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New ${CONTACT_DETAILS.company} Inquiry — ${division}`,
          from_name: `${CONTACT_DETAILS.company} Website`,
          name,
          phone,
          email,
          division,
          message: description,
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send inquiry.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setDivision(DIVISIONS[0]);
    setDescription("");
    setError(null);
    setSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight">Contact Us</h1>
          <p className="text-sm text-gray-600 mt-1">
            Reach {CONTACT_DETAILS.company} directly or submit an inquiry by
            division.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 items-start">
          {/* Direct Contact Details */}
          <section
            aria-label="Direct contact information"
            className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-5"
          >
            <h2 className="text-lg font-bold">Direct Contact</h2>

            <div className="rounded-xl bg-[#F8FAFC] border border-gray-200 p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Office Address
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                    {CONTACT_DETAILS.addressDisplay}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(CONTACT_DETAILS.addressDisplay, "address")
                  }
                  className="shrink-0 rounded-lg border border-gray-300 bg-white px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  {copiedField === "address" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
                <iframe
                  title="Meraki Intl Corp Office Location Map"
                  src={CONTACT_DETAILS.mapsEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-52 w-full border-0"
                />
              </div>

              <a
                href={CONTACT_DETAILS.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#063e63] hover:text-[#dd1c3f] transition"
              >
                <span>Open in Google Maps</span>
                <span>→</span>
              </a>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-gray-200 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Phone Number
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-3">
                <a
                  href={CONTACT_DETAILS.phoneHref}
                  className="text-base font-semibold text-[#dd1c3f] hover:underline"
                >
                  {CONTACT_DETAILS.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(CONTACT_DETAILS.phoneDisplay, "phone")
                  }
                  className="rounded-lg border border-gray-300 bg-white px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  {copiedField === "phone" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-gray-200 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Email Address
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-3">
                <a
                  href={CONTACT_DETAILS.emailHref}
                  className="text-base font-semibold text-[#dd1c3f] hover:underline break-all"
                >
                  {CONTACT_DETAILS.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_DETAILS.email, "email")}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  {copiedField === "email" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </section>

          {/* Service Inquiry Form */}
          <section
            aria-label="Service inquiry form"
            className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs"
          >
            <h2 className="text-lg font-bold mb-1">Service Inquiry</h2>
            <p className="text-sm text-gray-600 mb-6">
              Select a division and share your contact details.
            </p>

            {submitted ? (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-sm text-[#0F172A] space-y-4">
                <p>
                  Thank you, <strong>{name}</strong>. Your inquiry for{" "}
                  <strong>{division}</strong> has been sent to{" "}
                  <strong>{CONTACT_DETAILS.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center bg-[#063e63] hover:bg-[#dd1c3f] text-white text-xs font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3.5 py-2.5"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#063e63]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#063e63]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#063e63]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-division"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5"
                  >
                    Division *
                  </label>
                  <select
                    id="inquiry-division"
                    value={division}
                    onChange={(e) => setDivision(e.target.value as Division)}
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#063e63]"
                  >
                    {DIVISIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-description"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5"
                  >
                    Content *
                  </label>
                  <textarea
                    id="inquiry-description"
                    rows={4}
                    placeholder="Enter a description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#063e63]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#063e63] hover:bg-[#dd1c3f] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold py-3 rounded-lg transition cursor-pointer"
                >
                  {submitting ? "Submitting..." : "Submit"}
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}