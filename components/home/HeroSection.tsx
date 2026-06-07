"use client";

import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[100svh] lg:min-h-screen bg-[#0A0A0F]">

      {/* Glow orbs */}
      <div className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full bg-[#B5CC00]/10 blur-[180px]" />
      <div className="absolute bottom-0 right-0 h-[600px] w-[600px] rounded-full bg-[#7B2FBE]/20 blur-[180px]" />

      {/* Grid overlay */}
      {/* <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      /> */}

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl min-h-[100svh] flex-col items-center justify-center px-6 py-24 text-center lg:min-h-screen">

        {/* Headline */}
        <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Stop Losing Customers to Competitors Who Are{" "}
          <span className="relative inline-block">
            <span className="relative z-10 text-[#B5CC00]">
              Less Talented
            </span>
            <span className="absolute -bottom-2 left-0 h-[3px] w-full rounded-full bg-[#B5CC00]/40" />
          </span>{" "}
          But More Visible Online.
        </h1>

        {/* Subheadline */}
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/60 md:text-xl">
          Zayvora Tech runs your entire digital business — websites, stores,
          social media, ads, branding, and content — so you can focus on
          what you do best: building great products and serving great customers.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="#contact"
            className="group flex items-center gap-2.5 rounded-2xl bg-[#B5CC00] px-8 py-4 text-base font-bold text-black transition-all duration-300 hover:bg-[#c8e000] hover:shadow-[0_0_40px_rgba(181,204,0,0.5)] hover:-translate-y-0.5"
          >
            Get My Free Digital Audit
            <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            href="#services"
            className="group flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 text-base font-medium text-white backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:-translate-y-0.5"
          >
            See Exactly What We Do
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}