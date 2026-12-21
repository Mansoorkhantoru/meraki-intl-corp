"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

const Nav: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-8 py-2.5 sm:py-4">
        {/* Left: Brand Logo (Column) */}
        <Link
          href="/"
          onClick={closeSidebar}
          className="flex flex-col items-center gap-0.5 sm:gap-1.5 cursor-pointer shrink-0"
        >
          <img
            src="/logoo.webp"
            width={80}
            height={80}
            alt="Meridian Group"
            className="h-8 w-8 sm:h-14 sm:w-14 md:h-16 md:w-16 object-contain"
          />
          <p className="text-[9px] sm:text-xs md:text-sm font-bold tracking-tight leading-none whitespace-nowrap">
            <span className="text-[#dd1c3f]">MERAKI</span>{" "}
            <span className="text-[#063e63]">INTL</span>{" "}
            <span className="text-[#dd1c3f]">CORP</span>
          </p>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          {NAV_LINKS.map((link, idx) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative pb-1.5 text-[20px] transition-colors duration-300 hover:text-[#dd1c3f] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:w-0 after:bg-[#dd1c3f] after:transition-all after:duration-300 hover:after:w-full ${
                idx === 0 ? "text-gray-900" : "text-gray-700"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right: Desktop CTA Button */}
        <div className="hidden md:block">
          <Link
            href="/consultation"
            className="inline-flex items-center justify-center bg-[#063e63] hover:bg-[#dd1c3f] text-white text-sm font-medium px-5 py-2.5 rounded-md shadow-sm transition cursor-pointer"
          >
            Request Consultation
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={sidebarOpen}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-[#063e63] hover:bg-gray-100 transition cursor-pointer"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>

      {/* Animated Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex justify-end">
            {/* Backdrop */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={closeSidebar}
              aria-hidden="true"
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-2xs"
            />

            {/* Slide-out Drawer */}
            <motion.aside
              key="mobile-drawer"
              aria-label="Mobile Navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 32 }}
              className="relative z-10 w-72 max-w-[82vw] h-full bg-white shadow-2xl border-l border-gray-100 flex flex-col p-6"
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between pb-5 border-b border-gray-100">
                <Link
                  href="/"
                  onClick={closeSidebar}
                  className="flex flex-col items-center gap-1"
                >
                  <img
                    src="/logoo.webp"
                    width={90}
                    height={90}
                    alt="Meridian Group"
                    className="h-10 w-10 object-contain"
                  />
                  <span className="text-[10px] font-bold tracking-tight leading-none">
                    <span className="text-[#dd1c3f]">MERAKI</span>{" "}
                    <span className="text-[#063e63]">INTL</span>{" "}
                    <span className="text-[#dd1c3f]">CORP</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={closeSidebar}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition cursor-pointer"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Navigation Links + Request Consultation Right Below Contact Us */}
              <div className="mt-6 flex flex-col space-y-2 text-base font-medium text-gray-800">
                {NAV_LINKS.map((link, idx) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: 0.05 + idx * 0.04,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeSidebar}
                      className="block px-3 py-2.5 rounded-lg hover:bg-slate-50 hover:text-[#dd1c3f] transition"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Request Consultation Placed Right Below Contact Us */}
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: 0.05 + NAV_LINKS.length * 0.04,
                    ease: "easeOut",
                  }}
                  className="pt-3"
                >
                  <Link
                    href="/consultation"
                    onClick={closeSidebar}
                    className="w-full inline-flex items-center justify-center bg-[#063e63] hover:bg-[#dd1c3f] text-white text-sm font-semibold px-5 py-3 rounded-lg shadow-sm transition"
                  >
                    Request Consultation
                  </Link>
                </motion.div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Nav;