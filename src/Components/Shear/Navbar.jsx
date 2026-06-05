"use client";

import { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#121212] text-white border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-wide flex items-center gap-1">
              <span className="text-[#1e88e5]">hire</span>
              <span className="bg-gradient-to-r from-[#1e88e5] to-[#f4511e] bg-clip-text text-transparent">loop</span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/browse-jobs" className="text-gray-300 hover:text-white transition duration-200 text-sm font-medium">
              Browse Jobs
            </Link>
            <Link href="/company" className="text-gray-300 hover:text-white transition duration-200 text-sm font-medium">
              Company
            </Link>
            <Link href="/pricing" className="text-gray-300 hover:text-white transition duration-200 text-sm font-medium">
              Pricing
            </Link>

            {/* Vertical Divider */}
            <span className="text-gray-700">|</span>

            {/* Auth Buttons */}
            <Link href="/sign-in" className="text-[#7c4dff] hover:text-[#9575cd] transition duration-200 text-sm font-medium">
              Sign In
            </Link>
            <Link href="/get-started" className="bg-gradient-to-r from-[#6366f1] to-[#4f46e5] hover:from-[#4f46e5] hover:to-[#4338ca] text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-lg transition duration-200">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none transition duration-200"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                // Hamburger Icon
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                // Close Icon
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`${isOpen ? "block" : "hidden"} md:hidden bg-[#161616] border-b border-gray-800`} id="mobile-menu">
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
          <Link href="/browse-jobs" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 transition">
            Browse Jobs
          </Link>
          <Link href="/company" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 transition">
            Company
          </Link>
          <Link href="/pricing" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 transition">
            Pricing
          </Link>

          <div className="pt-4 pb-2 border-t border-gray-800 mt-2">
            <Link href="/sign-in" className="block px-3 py-2 rounded-md text-base font-medium text-[#9575cd] hover:text-white transition">
              Sign In
            </Link>
            <div className="mt-2 px-3">
              <Link href="/get-started" className="block text-center bg-gradient-to-r from-[#6366f1] to-[#4f46e5] text-white px-4 py-2.5 rounded-xl text-base font-medium shadow-md">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;