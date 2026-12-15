import React from "react";
import Link from "next/link";

const Nav: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        {/* Left: Brand Logo + Name & Subtitle */}
        <Link href="/" className="flex items-center gap-3 cursor-pointer">
          {/* <div className="w-9 h-9 bg-[#0F172A] text-white font-bold text-lg flex items-center justify-center rounded-md">
            M
          </div>
          <div className="flex flex-col text-left">
            <span className="text-base font-bold text-gray-900 leading-tight">
              Meridian Group
            </span>
            <span className="text-[11px] text-gray-500 font-medium">
              Multi-Division Enterprise
            </span>
          </div> */}
          <img src={"/logo.webp"} width={"100px"} height={"100px"} alt="" />
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          <Link
            href="/"
            className="flex items-center gap-1 text-gray-900 font-semibold hover:text-blue-600 transition"
          >
            <span>Home</span>
            
          </Link>
          <Link href="/services" className="hover:text-blue-600 transition">
            Services
          </Link>
          <Link
            href="/about"
            className="hover:text-blue-600 transition"
          >
            About Us
          </Link>
          <Link href="/contact" className="hover:text-blue-600 transition">
            Contact Us
          </Link>
        </div>

        {/* Right: CTA Button */}
        <div>
          <Link href="/consultation">
          <button
            type="button"
            className="bg-[#063e63] hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-md shadow-sm transition cursor-pointer"
          >
            Request Consultation
          </button>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Nav;