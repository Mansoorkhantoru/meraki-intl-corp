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

export default function InquiryFormPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [division, setDivision] = useState<Division>(DIVISIONS[0]);
  const [description, setDescription] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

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
          subject: `New Meridian Group Inquiry — ${division}`,
          from_name: "Meridian Group Website",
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
      <div className="max-w-xl mx-auto bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs">
        <h1 className="text-2xl font-extrabold mb-2">Service Inquiry</h1>
        <p className="text-sm text-gray-600 mb-6">
          Select a division and share your contact details.
        </p>

        {submitted ? (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-sm text-[#0F172A] space-y-4">
            <p>
              Thank you, <strong>{name}</strong>. Your inquiry for{" "}
              <strong>{division}</strong> has been sent.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center bg-[#1D63DC] hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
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
                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D63DC]"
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
                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D63DC]"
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
                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D63DC]"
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
                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#1D63DC]"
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
                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D63DC]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#063e63] hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold py-3 rounded-lg transition cursor-pointer"
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}