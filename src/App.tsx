/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Team from "./components/Team";
import StyleConsultant from "./components/StyleConsultant";
import HaircutVisualizer from "./components/HaircutVisualizer";
import Boutique from "./components/Boutique";
import LocationReviews from "./components/LocationReviews";
import BookingForm from "./components/BookingForm";
import ChatBot from "./components/ChatBot";
import { Service } from "./types";
import { useLanguage } from "./context/LanguageContext";
import { Scissors, Mail, ShieldCheck, MapPin, Sparkles, Star, Instagram } from "lucide-react";

export default function App() {
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] = useState<Service | null>(null);
  const [activeSection, setActiveSection] = useState<string>("home");
  const { t, services } = useLanguage();

  // Newsletter state
  const [newsEmail, setNewsEmail] = useState<string>("");
  const [newsSuccess, setNewsSuccess] = useState<boolean>(false);

  // Monitor screen positions to update navbar links on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "services", "barbers", "consultant", "boutique", "location"];
      const scrollPosition = window.scrollY + 160;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBookingStart = (service?: Service) => {
    if (service) {
      setPreselectedService(service);
    } else {
      setPreselectedService(null);
    }
    setBookingOpen(true);
  };

  const handleSelectRecommendedService = (styleName: string) => {
    // Find representative cut or construct custom AI service from localized array
    const representative = services.find(s => s.id === "sig-cut") || services[0];
    const customized: Service = {
      ...representative,
      name: `${t("resultCutLabel")}: ${styleName}`,
      description: t("nextRecDesc")
    };
    
    setPreselectedService(customized);
    setBookingOpen(true);
  };

  const handleNavigationTransition = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;

    // Persist newsletter list locally
    const currentSubscribers = JSON.parse(localStorage.getItem("mdc_subscribers") || "[]");
    localStorage.setItem("mdc_subscribers", JSON.stringify([...currentSubscribers, newsEmail]));

    setNewsEmail("");
    setNewsSuccess(true);
    setTimeout(() => setNewsSuccess(false), 5000);
  };

  return (
    <div className="bg-black font-sans tracking-tight min-h-screen relative selection:bg-[#D4AF37] selection:text-black">
      
      {/* Decorative vertical lines on left and right borders for classic publication feel */}
      <div className="fixed top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-[#D4AF37] via-white/5 to-[#D4AF37] opacity-20 z-40 hidden xl:block" />
      <div className="fixed top-0 bottom-0 right-0 w-[1px] bg-gradient-to-b from-[#D4AF37] via-white/5 to-[#D4AF37] opacity-20 z-40 hidden xl:block" />

      {/* Main interactive Header */}
      <Navbar 
        onBookClick={() => handleBookingStart()} 
        onNavigate={handleNavigationTransition}
        activeSection={activeSection}
      />

      {/* Sections Sequence */}
      <main>
        
        <div id="home">
          <Hero 
            onBookClick={() => handleBookingStart()} 
            onNavigate={handleNavigationTransition}
          />
        </div>

        <Services onSelectService={handleBookingStart} />

        <Team />

        <StyleConsultant onSelectRecommendedService={handleSelectRecommendedService} />

        <HaircutVisualizer />

        <Boutique />

        <LocationReviews />

      </main>

      {/* Exclusive footer with Newsletter forms and contact details */}
      <footer className="bg-black border-t border-white/10 py-20 px-4 md:px-8 relative z-10 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/10 pb-12 mb-12">
          
          {/* Footer Editorial Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#D4AF37]/10 p-2 text-[#D4AF37] border border-[#D4AF37]/30">
                <Scissors className="w-4 h-4" />
              </div>
              <span className="text-sm font-black uppercase tracking-[0.2em] text-white">
                MAISON <span className="text-[#D4AF37]">DE COUPE</span>
              </span>
            </div>
            <p className="text-white/50 text-xs leading-relaxed max-w-sm font-light">
              {t("footerAbout")}
            </p>

            {/* Premium Digital Contact Channels */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[10px] text-white/50 font-bold tracking-widest font-mono uppercase">
              <a href="mailto:abek31294@gmail.com" className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                abek31294@gmail.com
              </a>
              <a href="https://instagram.com/maisondecoupe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors">
                <Instagram className="w-3.5 h-3.5 text-[#D4AF37]" />
                @maisondecoupe
              </a>
            </div>

            <div className="text-[9px] text-[#D4AF37] font-mono tracking-widest uppercase flex items-center gap-1.5 pt-2 font-bold">
              <Star className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
              {t("footerTagline")}
            </div>
          </div>

          {/* Footer Navigation quick links */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-[9px] tracking-[0.25em] font-black text-white uppercase font-mono">{t("overlayLocation")}</h4>
            <ul className="space-y-3 text-xs uppercase tracking-wider font-bold">
              {["home", "services", "barbers", "consultant", "boutique", "location"].map((sec) => (
                <li key={sec}>
                  <button
                    onClick={() => handleNavigationTransition(sec)}
                    className="text-white/40 hover:text-[#D4AF37] transition-all cursor-pointer text-left uppercase text-[10px]"
                  >
                    {sec === "barbers" ? t("navBarbers") : sec === "consultant" ? t("navConsultant") : sec === "location" ? t("navLocation") : t(`nav${sec.charAt(0).toUpperCase() + sec.slice(1)}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer Newsletter Subscription */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="text-[9px] tracking-[0.25em] font-black text-white uppercase font-mono">{t("footerDispatches")}</h4>
            <p className="text-white/55 text-xs font-light leading-relaxed">
              {t("footerDispatchesDesc")}
            </p>

            {newsSuccess ? (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-none text-xs flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{t("dispatchJoined")}</span>
              </div>
            ) : (
              <form id="newsletter-form-footer" onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  id="newsletter-email-input"
                  type="email"
                  required
                  placeholder="gentleman@example.com"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  className="bg-[#0A0A0A] border border-white/10 hover:border-white/20 focus:border-[#D4AF37] rounded-none p-3.5 text-xs text-white placeholder-white/25 outline-none flex-grow"
                />
                <button
                  id="newsletter-submit-btn"
                  type="submit"
                  className="bg-[#D4AF37] border border-transparent hover:bg-black hover:text-[#D4AF37] hover:border-[#D4AF37] text-black font-black uppercase tracking-widest text-[9px] px-5 rounded-none transition-all cursor-pointer whitespace-nowrap"
                >
                  {t("joinDispatchBtn")}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Real Bottom and Copyrights */}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-[9px] font-mono tracking-widest text-white/30 gap-4 uppercase font-bold">
          <div>
            © {new Date().getFullYear()} {t("allRights")}
          </div>
          <div className="flex gap-4">
            <span className="hover:text-[#D4AF37] cursor-pointer">{t("privacyProcedures")}</span>
            <span>•</span>
            <span className="hover:text-[#D4AF37] cursor-pointer">{t("clubTerms")}</span>
          </div>
        </div>
      </footer>

      {/* Dynamic wizard popup overlay modal */}
      {bookingOpen && (
        <BookingForm 
          preselectedService={preselectedService} 
          onClose={() => {
            setBookingOpen(false);
            setPreselectedService(null);
          }}
          onBookingSuccess={() => {
            // Keep modal open so they can inspect their majestic ticket!
          }}
        />
      )}

      {/* Floating digital concierge chatbot widget */}
      <ChatBot />

    </div>
  );
}
