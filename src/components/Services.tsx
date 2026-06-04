/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Service } from "../types";
import { useLanguage } from "../context/LanguageContext";
import { Clock, DollarSign, Sparkles, Scissors, Landmark } from "lucide-react";

interface ServicesProps {
  onSelectService: (service: Service) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { t, services } = useLanguage();

  const categories = [
    { id: "all", label: t("cat_all") },
    { id: "hair", label: t("cat_hair") },
    { id: "shave", label: t("cat_shave") },
    { id: "treatment", label: t("cat_treatment") },
    { id: "combo", label: t("cat_combo") }
  ];

  const filteredServices = activeCategory === "all"
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 px-4 md:px-8 bg-[#0A0A0A] relative border-t border-b border-white/5 overflow-hidden">
      {/* Background watermark number */}
      <div className="absolute -top-16 -left-16 text-[350px] font-black leading-none text-white/[0.01] select-none pointer-events-none font-sans tracking-tighter">
        02
      </div>
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full filter blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.4em] text-[#D4AF37] font-black uppercase font-mono block mb-4">{t("servicesSubtitle")}</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-white mb-6">
            {t("servicesTitle")}
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mb-6" />
          <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
            {t("servicesDescription")}
          </p>
        </div>

        {/* Filter Categories tab list */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-16 max-w-4xl mx-auto">
          {categories.map(cat => (
            <button
              id={`cat-filter-${cat.id}`}
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-[10px] uppercase tracking-[0.2em] px-6 py-3.5 rounded-none border transition-all duration-300 font-bold cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#D4AF37] text-black border-[#D4AF37] font-black shadow-lg shadow-[#D4AF37]/10"
                  : "bg-black border-white/5 text-white/50 hover:text-white hover:border-white/20"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Listings Grid with physical luxury menu style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredServices.map(service => (
            <div
              id={`service-card-${service.id}`}
              key={service.id}
              className="bg-[#0A0A0A] border border-white/10 hover:border-[#D4AF37]/45 rounded-none p-6 lg:p-8 transition-all duration-300 flex flex-col justify-between group shadow-xl relative"
            >
              <div>
                {/* Header info (Name & Price) */}
                <div className="flex justify-between items-baseline gap-4 mb-2">
                  <h3 className="text-lg lg:text-xl font-black uppercase tracking-tight text-white group-hover:text-[#D4AF37] transition-colors">
                    {service.name}
                  </h3>
                  <div className="font-mono font-bold text-[#D4AF37] text-lg lg:text-xl shrink-0">
                    ${service.price}
                  </div>
                </div>

                {/* Interactive thin hover border */}
                <div className="h-[1px] w-full bg-white/10 group-hover:bg-[#D4AF37] transition-colors mb-4" />

                {/* Subtitle / Specs (Duration) */}
                <div className="flex items-center gap-2 mb-4 text-[10px] text-white/40 font-mono uppercase tracking-wider">
                  <span className="flex items-center gap-1 font-bold">
                    <Clock className="w-3.5 h-3.5 text-white/20" />
                    {service.duration} {t("serviceHours")}
                  </span>
                  <span>•</span>
                  <span className="bg-white/5 px-2 py-0.5 border border-white/10 text-white/60">
                    {service.category === "combo" ? t("serviceComboType") : `${t(`cat_${service.category}`)} ${t("serviceCraftType")}`}
                  </span>
                </div>

                {/* Description */}
                <p className="text-white/60 text-xs lg:text-sm leading-relaxed mb-6 font-light">
                  {service.description}
                </p>
              </div>

              {/* Call-to-action trigger to select service */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[9px] text-white/40 font-mono tracking-widest uppercase">
                  {t("allInclusive")}
                </span>
                <button
                  id={`btn-select-service-${service.id}`}
                  onClick={() => onSelectService(service)}
                  className="text-black bg-[#D4AF37] hover:bg-black hover:text-[#D4AF37] hover:border-[#D4AF37] py-2 px-5 rounded-none text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer border border-transparent font-sans"
                >
                  {t("bookServiceBtn")}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick notice regarding additional styles */}
        <div className="mt-16 text-center p-6 bg-black border border-white/5 rounded-none max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="bg-[#D4AF37]/10 p-2.5 rounded-none border border-[#D4AF37]/20 text-[#D4AF37] shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <p className="text-white/60 text-xs md:text-sm text-left font-light leading-relaxed">
            <span className="font-bold text-white uppercase tracking-wider">{t("styleAdviceTitle")}</span> {t("styleAdviceText")}
          </p>
        </div>

      </div>
    </section>
  );
}
