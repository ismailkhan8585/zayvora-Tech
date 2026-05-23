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
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Our Work", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Pricing", href: "/pricing" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
    {
      name: "Profile",
      href: "/company-profile.pdf",
      target: "_blank",
    },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-black/5 bg-white/95 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[76px] items-center justify-between">

          {/* Logo Section */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-w-0 shrink-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B5CC00] to-[#7B2FBE] shadow-lg shadow-[#7B2FBE]/20">
              <Image
                src="/logo.png"
                alt="Zayvora Tech"
                width={28}
                height={28}
                priority
                className="object-contain"
              />
            </div>

            <div className="flex min-w-0 flex-col">
              <Image
                src={
                  scrolled || mobileMenuOpen
                    ? "/logo2.png"
                    : "/logo2whight.png"
                }
                alt="Zayvora Tech"
                width={135}
                height={34}
                priority
                className="h-7 w-auto object-contain object-left"
              />

              <span
                className={`hidden text-[11px] font-medium tracking-wide sm:block ${
                  scrolled || mobileMenuOpen
                    ? "text-slate-500"
                    : "text-white/80"
                }`}
              >
                Your Business. Our Obsession.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center xl:flex">

            <nav className="flex items-center gap-1 2xl:gap-2">

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  target={(link as any).target}
                  rel={
                    (link as any).target
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={`
                    relative rounded-full px-3 xl:px-4 py-2
                    text-[14px] font-semibold
                    transition-all duration-300
                    whitespace-nowrap
                    ${
                      isActive(link.href)
                        ? "text-[#7B2FBE]"
                        : scrolled
                        ? "text-slate-700 hover:text-[#7B2FBE]"
                        : "text-white/90 hover:text-[#B5CC00]"
                    }
                  `}
                >
                  {link.name}

                  {isActive(link.href) && (
                    <span className="absolute bottom-0 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-[#B5CC00]" />
                  )}
                </Link>
              ))}

            </nav>

            {/* CTA Button */}
            <Link
              href="/contact"
              className="
                ml-4 inline-flex shrink-0 items-center justify-center
                rounded-full bg-gradient-to-r
                from-[#B5CC00] to-[#7B2FBE]
                px-5 py-2.5
                text-sm font-semibold text-white
                shadow-lg shadow-[#7B2FBE]/20
                transition-all duration-300
                hover:-translate-y-0.5
                hover:shadow-xl
              "
            >
              Let&apos;s Talk
            </Link>
          </div>

          {/* Tablet CTA + Mobile Menu */}
          <div className="flex items-center gap-3 xl:hidden">

            {/* Tablet CTA */}
            <Link
              href="/contact"
              className={`
                hidden md:inline-flex items-center justify-center
                rounded-full px-4 py-2
                text-sm font-semibold transition-all duration-300
                ${
                  scrolled
                    ? "bg-gradient-to-r from-[#B5CC00] to-[#7B2FBE] text-white"
                    : "bg-white/10 text-white backdrop-blur-md border border-white/20"
                }
              `}
            >
              Let&apos;s Talk
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`
                inline-flex h-11 w-11 items-center justify-center
                rounded-full border transition-all duration-300
                ${
                  scrolled || mobileMenuOpen
                    ? "border-slate-200 bg-white text-slate-700"
                    : "border-white/20 bg-white/10 text-white backdrop-blur-md"
                }
              `}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Menu */}
      <div
        className={`
          overflow-hidden transition-all duration-300 xl:hidden
          ${
            mobileMenuOpen
              ? "max-h-[1000px] opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <div className="border-t border-black/5 bg-white/95 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">

            <div className="grid gap-2">

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  target={(link as any).target}
                  rel={
                    (link as any).target
                      ? "noopener noreferrer"
                      : undefined
                  }
                  onClick={() => setMobileMenuOpen(false)}
                  className={`
                    rounded-2xl px-4 py-3
                    text-sm font-semibold
                    transition-all duration-200
                    ${
                      isActive(link.href)
                        ? "bg-[#F4EEFF] text-[#7B2FBE]"
                        : "text-slate-700 hover:bg-slate-100"
                    }
                  `}
                >
                  {link.name}
                </Link>
              ))}

              {/* Mobile CTA */}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="
                  mt-3 flex items-center justify-center
                  rounded-2xl bg-gradient-to-r
                  from-[#B5CC00] to-[#7B2FBE]
                  px-5 py-3 text-sm font-semibold text-white
                  shadow-lg
                "
              >
                Let&apos;s Talks
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;