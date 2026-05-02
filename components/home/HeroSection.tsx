"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { useEffect, useState } from "react";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
      alt: "tech city abstract",
    },
    {
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80",
      alt: "abstract digital network",
    },
    {
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
      alt: "modern corporate office building",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Slider Images */}
      <div className="absolute inset-0 z-0">
        {/* Grid Overlay */}
        <div className="absolute inset-0 z-10 bg-white/20"
          style={{
            backgroundImage: `linear-gradient(rgba(13, 27, 62, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(13, 27, 62, 0.08) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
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
              className="object-cover scale-105"
              priority={index === 0}
            />
          </div>
        ))}
        
        {/* Gradient Overlay - Purple tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#3a324a]/80 via-[#3a324a]/70 to-[#AB80FF]/10 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          

          {/* Title - Green for major headlines */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white drop-shadow-lg">
            Welcome to the <span className="text-[#a4b052]">Future</span> of{" "}
            <span className="text-[#a0b03d]">Digital Innovation</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md font-medium">
            We deliver cutting-edge IT solutions, from AI-driven platforms to{" "}
            enterprise web development. Transform your business with technology{" "}
            that scales.
          </p>

          {/* Buttons - Purple Gradient CTA */}
          <div className="flex flex-row items-center justify-center gap-2 sm:gap-3 pt-4">
            <Link
              href="#contact"
              className="group bg-white/10 backdrop-blur-sm border border-white/30 text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg font-semibold text-xs sm:text-sm md:text-base hover:bg-white/20 transition-all flex items-center gap-1.5 sm:gap-2"
            >
              Consult With Us
              <ChevronRightIcon className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            {/* Primary CTA - Purple Gradient */}
            <Link
              href="#services"
              className="group bg-gradient-to-r from-[#8C52FF] to-[#AB80FF] text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg font-semibold text-xs sm:text-sm md:text-base shadow-lg hover:shadow-xl hover:shadow-[#8C52FF]/30 hover:scale-105 transition-all flex items-center gap-1.5 sm:gap-2"
            >
              Explore Services
              <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
           
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center z-30">
        <div className="flex flex-col items-center gap-2 text-white/60 animate-bounce">
          <span className="text-xs tracking-widest font-semibold">SCROLL</span>
          <div className="w-px h-8 sm:h-10 bg-gradient-to-b from-white/60 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;