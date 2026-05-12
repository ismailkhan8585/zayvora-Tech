"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Business Solutions", href: "/business-solutions" },
    { name: "Projects", href: "/projects" },
    { name: "Careers", href: "/careers" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? "bg-white/90 py-3 shadow-sm backdrop-blur-xl"
          : "bg-transparent py-4 md:py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2"
        >
          <div className="flex items-center justify-center p-1 transition-transform hover:scale-105">
            <Image
              src="/logo.png"
              alt="Zayvora Tech"
              width={48}
              height={48}
              priority
              className="h-10 w-10 object-contain sm:h-11 sm:w-11"
            />
          </div>

          <Image
            src={scrolled || mobileMenuOpen ? "/logo2.png" : "/logo2whight.png"}
            alt="Zayvora Tech"
            width={130}
            height={36}
            priority
            className="h-7 w-auto object-contain sm:h-8"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold transition-colors ${
                pathname === link.href
                  ? scrolled
                    ? "text-[#7B2FBE]"
                    : "text-[#B5CC00]"
                  : scrolled
                  ? "text-gray-700 hover:text-[#7B2FBE]"
                  : "text-white/90 hover:text-[#B5CC00]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all md:hidden ${
            scrolled || mobileMenuOpen
              ? "border-black/10 bg-black/[0.03] text-[#0A0A0F]"
              : "border-white/15 bg-white/10 text-white backdrop-blur-md"
          }`}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileMenuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-4 mt-3 rounded-3xl border border-black/10 bg-white p-4 shadow-2xl sm:mx-6">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-2xl px-4 py-3 text-base font-bold transition-colors ${
                  pathname === link.href
                    ? "bg-[#F4EEFF] text-[#7B2FBE]"
                    : "text-[#11111A] hover:bg-[#F4EEFF] hover:text-[#7B2FBE]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;