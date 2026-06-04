/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Scissors, Phone, MapPin, Clock, Menu, X } from "lucide-react";
import { useLanguage, Language } from "../context/LanguageContext";

interface NavbarProps {
  onBookClick: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onBookClick, onNavigate, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: t("navHome"), id: "home" },
    { label: t("navServices"), id: "services" },
    { label: t("navBarbers"), id: "barbers" },
    { label: t("navConsultant"), id: "consultant" },
    { label: t("navBoutique"), id: "boutique" },
    { label: t("navLocation"), id: "location" }
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Banner Bar for Premium details */}
      <div className="bg-[#0A0A0A] border-b border-white/5 text-[10px] uppercase tracking-[0.25em] text-white/40 py-2.5 px-4 shadow-sm font-sans">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-bold text-white/50">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              {t("address")}
            </span>
            <span className="h-3 w-px bg-white/10 hidden md:inline"></span>
            <span className="flex items-center gap-1.5 font-bold text-white/50">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              {t("hours")}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:3105550199" className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors font-bold text-white/50">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              {t("phone")}
            </a>
            <span className="bg-[#D4AF37]/10 text-[#D4AF37] rounded-none px-3 py-0.5 text-[9px] font-black border border-[#D4AF37]/20">
              {t("valet")}
            </span>
          </div>
        </div>
      </div>

      {/* Main sticky navigation bar */}
      <nav id="navbar-main" className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-black/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3" 
          : "bg-[#0A0A0A]/90 backdrop-blur-sm border-b border-white/5 py-5"
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo / Brand Name */}
          <button 
            id="brand-logo"
            onClick={() => handleItemClick("home")}
            className="flex items-center gap-3 text-left group hover:opacity-90 transition-opacity"
          >
            <div className="bg-[#D4AF37]/10 p-2.5 rounded-none border border-[#D4AF37]/20 group-hover:border-[#D4AF37]/40 transition-colors">
              <Scissors className="w-5.5 h-5.5 text-[#D4AF37] transform group-hover:rotate-45 transition-transform" />
            </div>
            <div>
              <span className="font-sans text-xl md:text-2xl font-black tracking-tighter text-white block leading-none mb-1">
                ALYM <span className="text-[#D4AF37]">BARBERSHOP</span>
              </span>
              <span className="text-[9px] tracking-[0.4em] text-white/40 block uppercase font-mono">
                {t("logoSubtitle")}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <button
                id={`nav-${item.id}`}
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-all relative py-1.5 ${
                  activeSection === item.id 
                    ? "text-[#D4AF37]" 
                    : "text-white/60 hover:text-white"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]" />
                )}
              </button>
            ))}
          </div>

          {/* Book Experience Button & Language Dropdown */}
          <div className="hidden md:flex items-center gap-4">
            <button
              id="btn-reserve-nav"
              onClick={onBookClick}
              className="bg-transparent hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black border border-[#D4AF37] text-[11px] font-black uppercase tracking-[0.3em] py-3.5 px-6 rounded-none transition-all cursor-pointer"
            >
              {t("bookBtn")}
            </button>

            {/* Language Switcher */}
            <div className="relative inline-block text-left font-sans">
              <button
                id="lang-selector-trigger"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 bg-black border border-white/10 hover:border-[#D4AF37]/50 text-white hover:text-[#D4AF37] text-[11px] uppercase font-black tracking-widest px-4 py-3.5 transition-all cursor-pointer h-full"
              >
                <span>{language === "en" ? "EN" : language === "es" ? "ES" : "RU"}</span>
                <span className="text-[7px]">▼</span>
              </button>
              {langDropdownOpen && (
                <div 
                  id="lang-dropdown-panel"
                  className="absolute right-0 mt-1.5 w-28 bg-[#0A0A0A] border border-white/10 shadow-xl z-55 flex flex-col"
                >
                  {[
                    { code: "en" as Language, label: "EN • English" },
                    { code: "es" as Language, label: "ES • Español" },
                    { code: "ru" as Language, label: "RU • Русский" },
                  ].map((lng) => (
                    <button
                      id={`lang-opt-${lng.code}`}
                      key={lng.code}
                      onClick={() => {
                        setLanguage(lng.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`text-left px-3.5 py-3 text-[9px] uppercase tracking-widest font-bold transition-colors cursor-pointer border-b border-white/5 last:border-0 ${
                        language === lng.code
                          ? "bg-[#D4AF37] text-black font-black"
                          : "text-white/70 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {lng.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu trigger */}
          <button
            id="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#D4AF37] transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-[#0A0A0A] border-b border-white/5 shadow-2xl py-6 px-6">
            <div className="flex flex-col gap-4">
              {/* Mobile Language Switcher Touch Targets */}
              <div className="flex gap-2 border-b border-white/5 pb-4">
                {[
                  { code: "en" as Language, label: "English" },
                  { code: "es" as Language, label: "Español" },
                  { code: "ru" as Language, label: "Русский" },
                ].map((lng) => (
                  <button
                    id={`lang-opt-mobile-${lng.code}`}
                    key={lng.code}
                    onClick={() => setLanguage(lng.code)}
                    className={`flex-1 text-center py-2 text-[9px] uppercase tracking-widest font-black rounded-none border transition-all ${
                      language === lng.code
                        ? "bg-[#D4AF37] border-[#D4AF37] text-black"
                        : "bg-black border-white/10 text-white/60"
                    }`}
                  >
                    {lng.label.substring(0, 3)}
                  </button>
                ))}
              </div>

              {navItems.map((item) => (
                <button
                  id={`nav-mobile-${item.id}`}
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`text-left text-[10px] uppercase tracking-[0.2em] font-bold py-2.5 border-b border-white/5 transition-colors ${
                    activeSection === item.id 
                      ? "text-[#D4AF37]" 
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                id="btn-reserve-nav-mobile"
                onClick={() => {
                  onBookClick();
                  setMobileMenuOpen(false);
                }}
                className="w-full mt-2 bg-[#D4AF37] text-black text-[10px] font-black uppercase tracking-[0.3em] py-3.5 px-6 rounded-none text-center transition-all cursor-pointer"
              >
                {t("bookBtn")}
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
