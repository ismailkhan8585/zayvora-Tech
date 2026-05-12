"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import { useState, useCallback, useEffect } from "react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=90",
    badge: "Premium Digital Solutions",
    title: "Transform Your Business With Smart Digital Innovation",
    description:
      "We build professional websites, digital systems, AI-powered platforms, and marketing solutions that help your brand attract more customers.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=90",
    badge: "Growth Focused Technology",
    title: "Powerful Web & Marketing Solutions",
    description:
      "From modern websites to automation and digital campaigns, we create solutions that make your business faster, smarter, and more visible online.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=90",
    badge: "Built For Modern Brands",
    title: "Create A Professional Online Presence",
    description:
      "Give your business a premium digital identity with high-quality design, strong performance, and a user experience that builds trust instantly.",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide, paused]);

  const slide = slides[currentSlide];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden min-h-[100svh] lg:min-h-screen"
    >
      {/* MOBILE BACKGROUND */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* DESKTOP BACKGROUND */}
      <div className="absolute inset-0 hidden bg-[#0A0A0F] lg:block" />

      {/* DESKTOP GLOW */}
      <div className="absolute left-6 top-16 hidden h-[360px] w-[360px] rounded-full bg-[#B5CC00]/20 blur-[120px] lg:block" />
      <div className="absolute bottom-8 right-6 hidden h-[460px] w-[460px] rounded-full bg-[#7B2FBE]/30 blur-[140px] lg:block" />

      {/* ARROWS */}
      <div
        onClick={prevSlide}
        className="absolute left-4 top-1/2 z-30 -translate-y-1/2 cursor-pointer"
      >
        <ChevronLeft className="h-6 w-6 text-white/70 hover:text-[#B5CC00]" />
      </div>

      <div
        onClick={nextSlide}
        className="absolute right-4 top-1/2 z-30 -translate-y-1/2 cursor-pointer"
      >
        <ChevronRight className="h-6 w-6 text-white/70 hover:text-[#B5CC00]" />
      </div>

      {/* CONTENT CENTERED */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 flex items-center min-h-[100svh] lg:min-h-screen">
        <div className="grid items-center gap-12 lg:grid-cols-2 w-full">
          {/* TEXT */}
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md sm:text-sm">
              <Sparkles className="h-4 w-4 text-[#B5CC00]" />
              {slide.badge}
            </div>

            <h1 className="text-4xl font-black text-white md:text-6xl leading-tight">
              {slide.title}
            </h1>

            <p className="mt-6 text-white/80">{slide.description}</p>

            {/* PARALLEL BUTTONS */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:gap-4">
              <Link
                href="#contact"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#B5CC00] px-4 py-3 font-bold text-black"
              >
                Consult with
                <ChevronRight className="h-4 w-4" />
              </Link>

              <Link
                href="#services"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white"
              >
                Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* DESKTOP IMAGE */}
          <div className="relative hidden lg:block">
            <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-[#B5CC00]/20 to-[#7B2FBE]/30 blur-2xl" />

            <div className="relative overflow-hidden rounded-[34px] border border-white/10">
              <div className="relative h-[460px]">
                <Image
                  key={slide.image}
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}