"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl  mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className=" flex items-center justify-center  hover:scale-105 transition-transform p-1.5">
            <Image
              src="/logo.png"
              alt="Zayvora Tech"
              width={50}
              height={50}
              className="object-contain"
            />
          </div>
          {scrolled ? (
            <Image
              src="/logo2.png"
              alt="Zayvora Tech"
              width={120}
              height={32}
              className="object-contain h-8 w-auto"
            />
          ) : (
            <Image
              src="/logo2whight.png"
              alt="Zayvora Tech"
              width={120}
              height={32}
              className="object-contain h-8 w-auto"
            />
          )}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex mt-4 items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-brand-purple ${
                scrolled ? "text-gray-600" : "text-white/90"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`px-6 py-2 rounded-full font-semibold text-sm transition-all shadow-md hover:shadow-lg transform hover:scale-105 inline-flex items-center ${
              scrolled
                ? "bg-white text-black hover:bg-gray-100"
                : "bg-white text-brand-purple hover:bg-gray-100"
            }`}
          >
            Get Started
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <XMarkIcon
              className={`w-8 h-8 ${scrolled ? "text-[#0b1c34]" : "text-white"}`}
            />
          ) : (
            <Bars3Icon
              className={`w-8 h-8 ${scrolled ? "text-[#0D1B3E]" : "text-white"}`}
            />
          )}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-200 shadow-xl py-6 px-8 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-base font-medium text-gray-900 py-2 px-4 rounded-lg hover:bg-gray-100 hover:text-brand-purple transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-gradient-to-r from-brand-purple to-brand-purpleLight text-white text-center py-2 px-4 rounded-full font-semibold "
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;


