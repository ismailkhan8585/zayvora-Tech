"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, ChevronLeft } from "lucide-react";
import { useEffect, useState, useCallback } from "react";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
      alt: "tech city abstract",
      titleStart: "Welcome to the ",
      titleHighlight: "Future",
      titleEnd: " of Digital Innovation",
      description:
        "We deliver cutting-edge IT solutions, from AI-driven platforms to enterprise web development. Transform your business with technology that scales.",
    },
    {
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80",
      alt: "abstract digital network",
      titleStart: "Empowering ",
      titleHighlight: "Global",
      titleEnd: " Tech Solutions",
      description:
        "Zayvora Tech takes full responsibility for your online success. We help you escape the headaches of digital operations.",
    },
    {
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
      alt: "modern corporate office building",
      titleStart: "Building ",
      titleHighlight: "Next-Gen",
      titleEnd: " E-commerce",
      description:
        "Through our integrated digital presence solutions, your business can tap into billions of active users worldwide.",
    },
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {/* Grid */}
        <div
          className="absolute inset-0 z-10 bg-white/20"
          style={{
            backgroundImage: `linear-gradient(rgba(13, 27, 62, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(13, 27, 62, 0.08) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />

        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              className={`object-cover transition-transform duration-[10000ms] ${
                index === currentSlide ? "scale-110" : "scale-100"
              }`}
              priority={index === 0}
            />
          </div>
        ))}

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#3a324a]/90 via-[#371c52]/80 to-[#AB80FF]/20 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center">
        <div className="max-w-4xl mx-auto flex flex-col gap-8 h-[300px] justify-center relative">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ${
                index === currentSlide
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8 pointer-events-none"
              }`}
            >
              {/* Title */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-4">
                {slide.titleStart}
                <span className="text-[#b5cc00]">{slide.titleHighlight}</span>
                <br className="hidden md:block" />
                {slide.titleEnd}
              </h1>

              {/* Description */}
              <p className="text-base md:text-xl text-white/90 max-w-2xl mb-6">
                {slide.description}
              </p>

              {/* ✅ FIXED BUTTONS (Parallel on all screens) */}
              <div className="flex flex-row flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="#contact"
                  className="group bg-white/10 backdrop-blur-sm border border-white/30 text-white px-5 py-3 md:px-7 md:py-4 rounded-xl font-semibold text-sm md:text-base hover:bg-white/20 transition-all flex items-center gap-2"
                >
                  Consult With Us
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="#services"
                  className="group bg-gradient-to-r from-[#8C52FF] to-[#7b2fbe] text-white px-5 py-3 md:px-7 md:py-4 rounded-xl font-semibold text-sm md:text-base shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/20 text-white hidden sm:block"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/20 text-white hidden sm:block"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </section>
  );
};

export default Hero;