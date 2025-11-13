"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();


  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="container mx-auto flex flex-wrap items-center justify-between">
        {/* Logo */}
        {/* <Link href="/" className="flex items-center space-x-2">
          <img src="/logo.svg" alt="Logo" className="h-8 w-8" />
          <span className="text-xl font-semibold text-gray-800">MyApp</span>
        </Link> */}

        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl">💠</span>
          <span className="text-xl font-semibold text-gray-800">MyApp</span>
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-600 hover:text-gray-900 focus:outline-none"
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
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        { user && <>{user.firstName} {user.lastName} - ({user.email})</> }

        {/* Menu */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } w-full md:flex md:w-auto md:space-x-6 mt-3 md:mt-0`}
        >
          <Link
            href="/dashboard"
            className="block py-2 md:py-0 text-gray-700 hover:text-blue-600"
          >
            Home
          </Link>
          <Link
            href="/accounts"
            className="block py-2 md:py-0 text-gray-700 hover:text-blue-600"
          >
            Accounts
          </Link>
          <Link
            href="/about"
            className="block py-2 md:py-0 text-gray-700 hover:text-blue-600"
          >
            About
          </Link>
          <Link
            href="/services"
            className="block py-2 md:py-0 text-gray-700 hover:text-blue-600"
          >
            Services
          </Link>
          <Link
            href="/contact"
            className="block py-2 md:py-0 text-gray-700 hover:text-blue-600"
          >
            Contact
          </Link>

          {/* CTA Button */}

          <Link
            href="/logout"
            className="block py-2 md:py-0 text-gray-700 hover:text-blue-600"
          >
            Logout
          </Link>
        </div>
      </div>
    </nav>
  );
}
