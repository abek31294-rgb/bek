/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface HeroProps {
  onBookClick: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onBookClick, onNavigate }: HeroProps) {
  const { t, language } = useLanguage();

  // Check if current time falls in business hours
  const isCurrentlyOpen = (() => {
    const now = new Date();
    const hours = now.getUTCHours() - 7; // Convert to LA Time (PDT) approx
    const normalizedHours = (hours + 24) % 24;
    return normalizedHours >= 9 && normalizedHours < 20 && now.getUTCDay() !== 0;
  })();

  const verticalText = language === "es"
    ? "ESTABLECIDO EN LOS ÁNGELES 1994 • REFINADO CON ORGULLO"
    : language === "ru"
      ? "ОСНОВАНО В ЛОС-АНДЖЕЛЕСЕ 1994 • СДЕЛАНО С ГОРДОСТЬЮ"
      : "ESTABLISHED IN LOS ANGELES 1994 • CRAFTED WITH PRIDE";

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 md:px-8 bg-[#0A0A0A] overflow-hidden border-b border-white/5">
      {/* Background Graphic: Massive Outlined Theme Number */}
      <div className="absolute -bottom-24 -right-12 text-[450px] font-black leading-none text-white/[0.02] select-none pointer-events-none font-sans tracking-tighter">
        01
      </div>

      {/* Decorative Vertical Rotated Text */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 rotate-180 hidden xl:block" style={{ writingMode: "vertical-rl" }}>
        <span className="text-[9px] uppercase tracking-[0.6em] text-white/20 whitespace-nowrap font-mono">
          {verticalText}
        </span>
      </div>

      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column Text details */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Slogan highlight badge */}
          <div className="inline-flex items-center gap-2 bg-neutral-900/90 border border-[#D4AF37]/30 px-4 py-2 rounded-none text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-black mb-8 animate-fade-in font-sans">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t("exclusiveClub")}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter uppercase mb-8 text-white">
            {t("heroTitle_1")} <br />
            {t("heroTitle_2")} <br />
            <span className="text-[#D4AF37]">
              {t("heroTitle_3")}
            </span>
          </h1>

          <p className="text-white/60 text-sm md:text-base max-w-xl leading-relaxed mb-10 font-light">
            {t("heroDescription")}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-12">
            <button
              id="hero-book-cta"
              onClick={onBookClick}
              className="border-2 border-[#D4AF37] bg-[#D4AF37] text-black hover:bg-transparent hover:text-[#D4AF37] font-bold uppercase tracking-[0.25em] text-xs py-4 px-8 rounded-none transition-all duration-200 shadow-md active:scale-95 text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              {t("bookCta")}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="hero-services-cta"
              onClick={() => onNavigate("services")}
              className="bg-transparent hover:bg-white/5 text-white hover:text-[#D4AF37] font-bold uppercase tracking-[0.25em] text-xs py-4 px-8 rounded-none border border-white/20 hover:border-[#D4AF37] transition-all duration-200 text-center cursor-pointer"
            >
              {t("exploreMenu")}
            </button>
          </div>

          {/* Quick trust metrics */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 w-full max-w-lg font-sans">
            <div>
              <div className="text-3xl font-black text-[#D4AF37] tracking-tighter mb-1 select-none">12+</div>
              <div className="text-[9px] tracking-[0.2em] text-white/40 uppercase font-bold">{t("statYears")}</div>
            </div>
            <div>
              <div className="text-3xl font-black text-[#D4AF37] tracking-tighter mb-1 flex items-center gap-1 select-none">
                4.9 <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37] inline" />
              </div>
              <div className="text-[9px] tracking-[0.2em] text-white/40 uppercase font-bold">{t("statReviews")}</div>
            </div>
            <div>
              <div className="text-3xl font-black text-[#D4AF37] tracking-tighter mb-1 uppercase select-none">03</div>
              <div className="text-[9px] tracking-[0.2em] text-white/40 uppercase font-bold font-sans">{t("statBarbers")}</div>
            </div>
          </div>
        </div>

        {/* Right Column Image Representation */}
        <div className="lg:col-span-1" /> {/* Spacer column for bold grid styling */}
        <div className="lg:col-span-4 relative w-full flex items-center justify-center">
          <div className="relative bg-[#0A0A0A] border border-white/5 p-3 rounded-none shadow-2xl w-full max-w-md lg:max-w-none overflow-hidden group">
            
            {/* Status indicator badge */}
            <div className="absolute top-6 right-6 z-20 bg-black/90 border border-white/10 rounded-none px-4 py-2 backdrop-blur-md shadow-lg flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isCurrentlyOpen ? "bg-[#D4AF37]" : "bg-neutral-600"} animate-pulse`} />
              <span className="text-[9px] font-bold text-white tracking-widest uppercase">
                {isCurrentlyOpen ? t("openBadge_open") : t("openBadge_closed")}
              </span>
            </div>

            <img
              src="/src/assets/images/barbershop_hero_1780035978105.png"
              alt="Alym Barbershop luxury interior"
              referrerPolicy="no-referrer"
              className="w-full h-[320px] md:h-[450px] object-cover rounded-none grayscale group-hover:grayscale-0 transition-all duration-700 select-none scale-100 group-hover:scale-105"
            />
            
            {/* Location highlight overlay banner */}
            <div className="absolute bottom-6 left-6 right-6 bg-black/95 border border-white/10 rounded-none p-4 backdrop-blur-md flex items-center justify-between gap-4 text-left">
              <div>
                <span className="text-[8px] tracking-[0.25em] text-white/40 block uppercase font-mono mb-1">{t("overlayLocation")}</span>
                <span className="text-xs font-bold uppercase text-white">123 Hart St, Los Angeles</span>
              </div>
              <div className="text-right">
                <span className="text-[8px] tracking-[0.25em] text-white/40 block uppercase font-mono mb-1">{t("overlayParking")}</span>
                <span className="text-xs font-bold uppercase text-[#D4AF37]">{t("overlayValet")}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
