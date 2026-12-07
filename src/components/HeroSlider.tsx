"use client";
import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { HeroSlide } from '@/types/store';

interface ExtendedHeroSlide extends HeroSlide {
  mobileImage?: string;
}

interface HeroSliderProps {
  slides: ExtendedHeroSlide[];
}

// Phone ke liye alag vertical/portrait editorial fashion slides
const MOBILE_SLIDES: ExtendedHeroSlide[] = [
  {
    id: 101,
    tag: "New Article",
    title: "Sculpted Form. Effortless Poise.",
    subtitle: "Architectural silhouettes tailored from 280 GSM combed French terry and custom-milled organic cotton for an unmistakable drape.",
    image: "https://images.pexels.com/photos/17783372/pexels-photo-17783372.jpeg",
    ctaPrimary: "Explore Collection",
    ctaSecondary: "View Lookbook"
  },
  {
    id: 102,
    tag: "Signature",
    title: "The Art of Quiet Luxury.",
    subtitle: "Refined drop-shoulder proportions, tonal herringbone finishes, and a palette inspired by raw earth and warm stone.",
    image: "https://images.pexels.com/photos/30725121/pexels-photo-30725121.jpeg",
    ctaPrimary: "Explore Collection",
    ctaSecondary: "The Fabric Craft"
  },
  {
    id: 103,
    tag: "Permanent Wardrobe",
    title: "Timeless Essentials, Perfected.",
    subtitle: "Small-batch everyday staples engineered for enduring structure, breathability, and softness that deepens with every wear.",
    image: "https://images.pexels.com/photos/15624585/pexels-photo-15624585.jpeg",
    ctaPrimary: "Discover Now",
    ctaSecondary: "Lookbook"
  }
];

export const HeroSlider: React.FC<HeroSliderProps> = ({ slides }) => {
  const [activeHero, setActiveHero] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect Desktop vs Mobile screen
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  const currentSlides = isMobile ? MOBILE_SLIDES : slides;

  // Reset index if slide count differs between desktop & mobile
  useEffect(() => {
    setActiveHero(0);
  }, [isMobile]);

  // Auto-slide every 5.5 seconds
  useEffect(() => {
    if (!currentSlides.length) return;
    const timer = setInterval(() => {
      setActiveHero((prev) => (prev + 1) % currentSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [currentSlides.length]);

  return (
    <section className="relative z-0 h-[86vh] sm:h-[88vh] min-h-[580px] max-h-[880px] overflow-hidden bg-[#141210]">
      {currentSlides.map((slide, index) => {
        const isActive = activeHero === index;

        return (
          <div
            key={`${isMobile ? 'mob' : 'desk'}-${slide.id}`}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Image with Slow Luxury Zoom */}
            <img
              src={isMobile && slide.mobileImage ? slide.mobileImage : slide.image}
              alt={slide.title}
              className={`w-full h-full object-cover object-top md:object-center filter brightness-[0.8] contrast-[1.04] transition-transform duration-[6500ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />

            {/* Editorial Vignette & Top Header Contrast Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/45 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent pointer-events-none" />

            {/* Editorial Content */}
            <div className="absolute inset-0 flex items-end md:items-center pb-20 md:pb-0 pt-20">
              <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 w-full text-white">
                <div className="max-w-xl space-y-5">
                  {/* Minimalist Branded Eyebrow Tag */}
                  <div className="inline-flex items-center space-x-2.5">
                    <span className="w-6 h-[1px] bg-[#E3C7B8]" />
                    <span className="text-[#F5E5DC] text-[10px] sm:text-[11px] font-medium tracking-[0.28em] uppercase">
                      {slide.tag}
                    </span>
                  </div>

                  {/* Luxury Serif Headline */}
                  <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-serif tracking-[-0.01em] leading-[1.1] text-[#FAF7F2] font-light">
                    {slide.title}
                  </h1>

                  {/* Refined Editorial Description */}
                  <p className="text-[#FAF7F2]/80 text-xs sm:text-[15px] font-light max-w-md leading-[1.75] tracking-wide">
                    {slide.subtitle}
                  </p>

                  {/* Branded Luxury CTA Buttons */}
                  <div className="pt-3 flex flex-wrap items-center gap-3.5 sm:gap-5">
                    <button
                      type="button"
                      onClick={() => {
                        document.getElementById("product-showcase")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-7 sm:px-9 py-3.5 sm:py-4 bg-[#FAF7F2] text-[#1A1A1A] font-medium text-[11px] tracking-[0.22em] uppercase hover:bg-[#EED9CE] transition-all duration-300 flex items-center group cursor-pointer shadow-lg"
                    >
                      <span>{slide.ctaPrimary}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-2.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        document.getElementById("fabric-story")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-6 sm:px-8 py-3.5 sm:py-4 bg-black/25 backdrop-blur-md border border-white/35 text-[#FAF7F2] font-medium text-[11px] tracking-[0.22em] uppercase hover:bg-white hover:text-[#1A1A1A] hover:border-white transition-all duration-300 cursor-pointer"
                    >
                      {slide.ctaSecondary}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Minimalist Bottom Slide Indicators (No Arrows) */}
      <div className="absolute bottom-7 sm:bottom-10 left-6 sm:left-10 lg:left-16 z-20 flex items-center space-x-2.5">
        {currentSlides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveHero(idx)}
            className={`h-[2px] transition-all duration-500 cursor-pointer ${
              activeHero === idx
                ? "w-10 bg-[#FAF7F2]"
                : "w-4 bg-white/35 hover:bg-white/65"
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};