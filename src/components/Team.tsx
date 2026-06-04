/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Star, ShieldCheck, Landmark, Award, Zap } from "lucide-react";

export default function Team() {
  const { t, barbers } = useLanguage();

  return (
    <section id="barbers" className="py-24 px-4 md:px-8 bg-[#0A0A0A] relative border-b border-white/5 overflow-hidden">
      {/* Background watermark number */}
      <div className="absolute -bottom-16 -right-16 text-[320px] font-black leading-none text-white/[0.012] select-none pointer-events-none font-sans tracking-tighter col-span-3">
        03
      </div>
      <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-[#D4AF37]/5 rounded-full filter blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.4em] text-[#D4AF37] font-black uppercase font-mono block mb-4">{t("teamSubtitle")}</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-white mb-6 animate-fade-in text-center">
            {t("teamTitle")}
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mb-6" />
          <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
            {t("teamDescription")}
          </p>
        </div>

        {/* Dynamic collage featuring barber_working asset */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20 font-sans">
          
          {/* Collage left: Master Barber at Work Showcase */}
          <div className="lg:col-span-5 relative bg-black border border-white/10 p-3 rounded-none flex flex-col justify-between overflow-hidden">
            <div className="relative h-[250px] lg:h-[350px] rounded-none overflow-hidden mb-6">
              <img
                src="/src/assets/images/barber_working_1780035995320.png"
                alt="Master Barber meticulous grooming work"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale filter contrast-[110%] group-hover:grayscale-0 duration-500"
              />
              <div className="absolute bottom-4 left-4 bg-black/95 border border-[#D4AF37]/35 px-4 py-2 rounded-none shadow-lg backdrop-blur-md flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
                <span className="text-[9px] font-mono tracking-widest text-[#D4AF37] uppercase font-black">{t("teamSpotlight")}</span>
              </div>
            </div>

            <div className="px-3 pb-3 text-left">
              <h4 className="font-sans text-xs uppercase tracking-[0.25em] font-black text-white mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#D4AF37]" />
                <span>{t("teamStandardTitle")}</span>
              </h4>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                {t("teamStandardQuote")}
              </p>
            </div>
          </div>

          {/* Collage right: Barber Bio Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {barbers.map(b => (
              <div
                id={`barber-member-card-${b.id}`}
                key={b.id}
                className="bg-black/40 border border-white/5 hover:border-[#D4AF37]/45 rounded-none p-6 flex flex-col justify-between text-left group transition-all h-[380px] relative"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-10 h-10 rounded-none bg-neutral-900 border border-[#D4AF37]/25 text-[#D4AF37] font-bold flex items-center justify-center text-xs group-hover:bg-[#D4AF37] group-hover:text-black transition-all shadow-md">
                      {b.avatar}
                    </div>
                    <div>
                      <h4 className="font-black text-xs uppercase tracking-wider text-white group-hover:text-[#D4AF37] leading-tight transition-colors">
                        {b.name}
                      </h4>
                      <span className="text-[9px] font-mono uppercase tracking-widest text-white/40 block mt-0.5 max-w-[120px] truncate">{b.role}</span>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-white/60 line-clamp-4 mb-4 font-light">
                    {b.bio}
                  </p>

                  {/* Specialty Badges list */}
                  <div className="space-y-1.5 pt-3.5 border-t border-white/5">
                    <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase mb-1">{t("teamSpecialties")}</span>
                    <div className="flex flex-wrap gap-1">
                      {b.specialty.map((spec, idx) => (
                        <span
                          key={idx}
                          className="inline-block bg-white/5 border border-white/10 text-white/75 rounded-none px-2 py-0.5 text-[8px] uppercase font-bold tracking-wider"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Rating specifications */}
                <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between shrink-0 font-mono">
                  <span className="text-[9px] tracking-wider text-[#D4AF37] uppercase">{t("teamSatisfaction")}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] font-black text-[#D4AF37]">⭐ {b.rating}</span>
                    <span className="text-[9px] text-white/30">({b.reviewsCount})</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
