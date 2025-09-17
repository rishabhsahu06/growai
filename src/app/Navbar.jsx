"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="w-full relative">
      {/* Top promotional banner */}
      <div className="bg-primary text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center text-sm font-medium">
          <span className="flex items-center gap-2">
            Free Courses ⭐ Sale Ends Soon, Get It Now
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="bg-white border-b border-gray-200 relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
            </div>

            {/* Desktop navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a
                  href="#"
                  className="text-gray-900 hover:text-orange-500 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Home
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-orange-500 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Courses
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-orange-500 px-3 py-2 text-sm font-medium transition-colors"
                >
                  About Us
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-orange-500 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Pricing
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-orange-500 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Contact
                </a>
              </div>
            </div>

            {/* Desktop auth buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-gray-600 text-sm font-medium">Sign Up</span>
              <Button className="bg-primary hover:bg-orange-600 text-white px-6 py-2 rounded-lg text-sm font-medium">
                Login
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-600 hover:text-gray-900 focus:outline-none focus:text-gray-900 p-2"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu - Now positioned absolutely to overlay content */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 z-40 bg-white border-b border-gray-200 shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 text-center">
              <a
                href="#"
                className="text-gray-900 hover:text-orange-500 block px-3 py-2 text-base font-medium transition-colors"
              >
                Home
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-orange-500 block px-3 py-2 text-base font-medium transition-colors"
              >
                Courses
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-orange-500 block px-3 py-2 text-base font-medium transition-colors"
              >
                About Us
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-orange-500 block px-3 py-2 text-base font-medium transition-colors"
              >
                Pricing
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-orange-500 block px-3 py-2 text-base font-medium transition-colors"
              >
                Contact
              </a>
              <div className="flex flex-col items-center space-y-2 px-3 pt-4 border-t border-gray-200">
                <span className="text-gray-600 text-sm font-medium">
                  Sign Up
                </span>
                <Button className="bg-primary hover:bg-orange-600 text-white px-6 py-2 rounded-lg text-sm font-medium">
                  Login
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}

export default Navbar;
