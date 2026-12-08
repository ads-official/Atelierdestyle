"use client";
import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';

export const FabricStory: React.FC = () => {
  return (
    <section
      id="fabric-story"
      className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28"
    >
      {/* Block 1: The Textile Philosophy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="space-y-6">
          <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#9B5B3E]">
            The Textile Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#1A1A1A] leading-snug">
            Substantial Weight. Effortless Drape. Built to Outlast Seasons.
          </h2>
          <p className="text-[#554E48] text-sm sm:text-base leading-relaxed font-light">
            True luxury begins where the eye rarely looks—inside the yarn itself. While ordinary basics lose structure after a handful of washes,{" "}
            <span className="font-medium text-[#1A1A1A]">Atelier de Style</span>{" "}
            knits exclusively with dense, long-staple combed cotton engineered for a rich, architectural fall that holds its silhouette year after year.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-2">
            <div className="border-l-2 border-[#D2BBAA] pl-4">
              <span className="text-xl font-mono font-medium text-[#1A1A1A]">100% Pure</span>
              <p className="text-xs text-[#7A7169] mt-1 font-light">
                Combed natural fibres, zero synthetic blends
              </p>
            </div>
            <div className="border-l-2 border-[#D2BBAA] pl-4">
              <span className="text-xl font-mono font-medium text-[#1A1A1A]">Pre-Shrunk</span>
              <p className="text-xs text-[#7A7169] mt-1 font-light">
                Enzyme-washed for lasting fit & softness
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                document.getElementById("product-showcase")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center text-xs uppercase tracking-[0.22em] font-medium text-[#1A1A1A] border-b border-[#1A1A1A] pb-1.5 hover:text-[#9B5B3E] hover:border-[#9B5B3E] transition cursor-pointer"
            >
              <span>Explore the Collection</span>
              <ArrowUpRight className="w-4 h-4 ml-1.5" />
            </button>
          </div>
        </div>

        {/* Clean Image Without Overlay Badges */}
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#EAE2D5] border border-[#E6DDD0] shadow-lg">
          <img
            src="https://images.pexels.com/photos/9775442/pexels-photo-9775442.jpeg"
            alt="Atelier de Style heavyweight cotton craftsmanship"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>

      {/* Block 2: Precision Tailoring & Finish */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Clean Image Without Overlay Badges */}
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#EAE2D5] border border-[#E6DDD0] shadow-lg order-2 lg:order-1">
          <img
            src="https://images.pexels.com/photos/3765538/pexels-photo-3765538.jpeg"
            alt="Tailored garment silhouette and refined seams"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>

        <div className="space-y-6 order-1 lg:order-2">
          <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#9B5B3E]">
            Precision Tailoring
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#1A1A1A] leading-snug">
            Quiet Details That Define Every Silhouette.
          </h2>
          <p className="text-[#554E48] text-sm sm:text-base leading-relaxed font-light">
            From high-recovery ribbed collars that never lose tension to clean, reinforced seams and balanced shoulder proportions, every garment is finished with the restraint and discipline of modern couture.
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm font-normal text-[#443E38]">
            <li className="flex items-center">
              <Check className="w-4 h-4 text-[#BA684B] mr-2.5 shrink-0" />
              <span>Bio-washed finish for a smooth, pill-resistant surface</span>
            </li>
            <li className="flex items-center">
              <Check className="w-4 h-4 text-[#BA684B] mr-2.5 shrink-0" />
              <span>Deep, fade-resistant dyes crafted for timeless neutrals</span>
            </li>
            <li className="flex items-center">
              <Check className="w-4 h-4 text-[#BA684B] mr-2.5 shrink-0" />
              <span>Small-batch production with strict multi-point quality checks</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};