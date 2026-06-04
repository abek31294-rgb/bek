/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { TESTIMONIALS } from "../data";
import { MapPin, Clock, Star, Landmark, ShieldCheck, Mail, MessageSquare, Plus, Search, Instagram } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";


interface Testimonial {
  id: string;
  name: string;
  location: string;
  review: string;
  rating: number;
  date: string;
}

export default function LocationReviews() {
  const { t, language } = useLanguage();
  const [mapType, setMapType] = useState<"google" | "blueprint">("google");

  const isEs = language === "es";
  const isRu = language === "ru";

  const labelGoogleMap = isEs ? "Mapa en Vivo" : isRu ? "Интерактивная Карта" : "Live Google Map";
  const labelBlueprintMap = isEs ? "Plano de Salón" : isRu ? "Чертеж Салона" : "Salon Blueprint";

  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [starFilter, setStarFilter] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  // Submit new review state
  const [authorName, setAuthorName] = useState<string>("");
  const [authorLoc, setAuthorLoc] = useState<string>("Los Angeles");
  const [userRating, setUserRating] = useState<number>(5);
  const [reviewBody, setReviewBody] = useState<string>("");
  const [submittedReview, setSubmittedReview] = useState<boolean>(false);

  useEffect(() => {
    const saved = localStorage.getItem("mdc_testimonials");
    if (saved) {
      setReviews(JSON.parse(saved));
    } else {
      setReviews(TESTIMONIALS);
    }
  }, []);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !reviewBody) return;

    const newRev: Testimonial = {
      id: "R-" + Date.now(),
      name: authorName,
      location: authorLoc,
      review: reviewBody,
      rating: userRating,
      date: "Just now"
    };

    const updated = [newRev, ...reviews];
    setReviews(updated);
    localStorage.setItem("mdc_testimonials", JSON.stringify(updated));

    // Reset form
    setAuthorName("");
    setAuthorLoc("Los Angeles");
    setUserRating(5);
    setReviewBody("");
    setSubmittedReview(true);
    setTimeout(() => setSubmittedReview(false), 4000);
  };

  const filteredReviews = reviews.filter(rev => {
    const matchesFilter = starFilter === 0 ? true : rev.rating === starFilter;
    const matchesSearch = rev.review.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          rev.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="location" className="py-28 px-4 md:px-8 bg-black text-left relative font-sans border-t border-white/5">
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#D4AF37]/5 rounded-none filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Location & Hours details */}
        <div className="lg:col-span-6 space-y-10">
          
          <div className="text-left">
            <span className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-black uppercase font-mono block mb-3">LOS ANGELES HEADQUARTERS</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-widest text-white mb-6">
              Establishment Location
            </h2>
            <div className="w-20 h-1 bg-[#D4AF37] mb-6" />
          </div>

          {/* Core Info Panels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            
            <div className="bg-[#0A0A0A] p-6 rounded-none border border-white/10">
              <div className="flex items-center gap-2.5 text-[#D4AF37] mb-4">
                <MapPin className="w-4 h-4 shrink-0" />
                <h4 className="text-[10px] uppercase font-black tracking-widest font-mono">Our Address</h4>
              </div>
              <p className="text-white text-xs font-black uppercase tracking-wider leading-relaxed">
                123 Hart St <br />
                Los Angeles, CA 90028
              </p>
              <span className="text-[9px] text-white/40 block mt-4 font-mono uppercase tracking-widest">
                Located at the corner of Hart St. Secure parking at front.
              </span>
            </div>

            <div className="bg-[#0A0A0A] p-6 rounded-none border border-white/10">
              <div className="flex items-center gap-2.5 text-[#D4AF37] mb-4">
                <Clock className="w-4 h-4 shrink-0" />
                <h4 className="text-[10px] uppercase font-black tracking-widest font-mono">Bespoke Hours</h4>
              </div>
              <div className="space-y-2 text-[10px] text-white uppercase tracking-wider font-extrabold">
                <div className="flex justify-between items-center">
                  <span className="text-white/55">Mon - Fri:</span>
                  <span className="text-[#D4AF37]">9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/55">Saturday:</span>
                  <span className="text-[#D4AF37]">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center text-[#D4AF37]">
                  <span className="text-[#D4AF37]/60">Sunday:</span>
                  <span className="text-[8px] tracking-widest font-black bg-[#D4AF37]/10 px-2 py-0.5">Members Only</span>
                </div>
              </div>
            </div>

            {/* Premium Digital Contact Channels */}
            <div className="bg-[#0A0A0A] p-6 rounded-none border border-white/10 sm:col-span-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-[#D4AF37]">
                    <Mail className="w-4 h-4 shrink-0" />
                    <h4 className="text-[10px] uppercase font-black tracking-widest font-mono">Digital Correspondence</h4>
                  </div>
                  <a 
                    id="link-gmail-direct"
                    href="mailto:abek31294@gmail.com" 
                    className="inline-block text-white text-xs font-black uppercase tracking-wider hover:text-[#D4AF37] transition-colors border-b border-white/10 hover:border-[#D4AF37] pb-0.5 font-mono"
                  >
                    abek31294@gmail.com
                  </a>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-[#D4AF37]">
                    <Instagram className="w-4 h-4 shrink-0" />
                    <h4 className="text-[10px] uppercase font-black tracking-widest font-mono">Instagram Residence</h4>
                  </div>
                  <a 
                    id="link-instagram-direct"
                    href="https://instagram.com/maisondecoupe" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-block text-white text-xs font-black uppercase tracking-wider hover:text-[#D4AF37] transition-colors border-b border-white/10 hover:border-[#D4AF37] pb-0.5 font-mono"
                  >
                    @maisondecoupe
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Toggles for Map Views */}
          <div className="flex gap-2">
            <button
              id="map-toggle-google-btn"
              onClick={() => setMapType("google")}
              className={`text-[9px] font-black uppercase tracking-widest px-4 py-2 border rounded-none transition-all cursor-pointer ${
                mapType === "google"
                  ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                  : "text-white/45 hover:text-[#D4AF37] border-white/10 hover:border-[#D4AF37]/35 bg-[#050505]"
              }`}
            >
              {labelGoogleMap}
            </button>
            <button
              id="map-toggle-blueprint-btn"
              onClick={() => setMapType("blueprint")}
              className={`text-[9px] font-black uppercase tracking-widest px-4 py-2 border rounded-none transition-all cursor-pointer ${
                mapType === "blueprint"
                  ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                  : "text-white/45 hover:text-[#D4AF37] border-white/10 hover:border-[#D4AF37]/35 bg-[#050505]"
              }`}
            >
              {labelBlueprintMap}
            </button>
          </div>

          {/* Interactive map display frame */}
          <div className="relative bg-[#0A0A0A] border border-white/10 rounded-none h-[280px] overflow-hidden flex items-center justify-center">
            {mapType === "google" ? (
              <div id="google-distance-map-container" className="w-full h-full relative">
                <iframe
                  id="google-maps-iframe-embed"
                  title="Google Map of Alym Barbershop"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  src="https://maps.google.com/maps?q=123+Hart+St,+Los+Angeles,+CA&z=16&output=embed&iwloc=near"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-[25%] invert-[90%] contrast-[115%]"
                />
                
                {/* Floating Coordinates Tag */}
                <div className="absolute bottom-4 left-4 bg-black/95 border border-white/10 rounded-none p-3 backdrop-blur-md text-[9px] space-y-1 z-10 pointer-events-none">
                  <div className="font-extrabold text-white tracking-widest uppercase">MAISON DE COUPE LA</div>
                  <div className="text-[#D4AF37] font-mono font-bold">COORD: 34.1974° N, 118.3790° W</div>
                </div>
              </div>
            ) : (
              <div id="blueprint-map-container" className="w-full h-full relative flex items-center justify-center">
                {/* Custom stylized blueprint map background */}
                <svg viewBox="0 0 600 300" className="absolute inset-0 w-full h-full opacity-45 select-none" fill="none">
                  {/* Grid matrix lines */}
                  <path d="M0,50 L600,50 M0,100 L600,100 M0,150 L600,150 M0,200 L600,200 M0,250 L600,250" stroke="#1c1c1c" strokeWidth="0.8" />
                  <path d="M100,0 L100,300 M200,0 L200,300 M300,0 L300,300 M400,0 L400,300 M500,0 L500,300" stroke="#1c1c1c" strokeWidth="0.8" />
                  
                  {/* Streets roads */}
                  <line x1="280" y1="0" x2="280" y2="300" stroke="#262626" strokeWidth="18" />
                  <line x1="0" y1="140" x2="600" y2="140" stroke="#262626" strokeWidth="18" />
                  <line x1="420" y1="0" x2="420" y2="300" stroke="#262626" strokeWidth="10" />

                  {/* Text street tags */}
                  <text x="294" y="50" fill="#525252" fontSize="8" fontFamily="monospace" transform="rotate(90, 294, 50)" letterSpacing="2">HART STREET</text>
                  <text x="40" y="132" fill="#525252" fontSize="8" fontFamily="monospace" letterSpacing="2">LANKERSHIM BLVD</text>
                  <text x="430" y="240" fill="#525252" fontSize="8" fontFamily="monospace" transform="rotate(90, 430, 240)" letterSpacing="2">VINELAND AVE</text>

                  {/* Landmark building boxes */}
                  <rect x="180" y="40" width="80" height="50" rx="0" fill="#000000" stroke="#333333" />
                  <text x="220" y="70" fill="#a3a3a3" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">HAIR ACADEMY</text>
                  
                  <rect x="300" y="40" width="80" height="50" rx="0" fill="#000000" stroke="#333333" />
                  <text x="340" y="70" fill="#a3a3a3" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">LOCAL CAFE</text>

                  {/* Barbershop spotlight locator */}
                  <circle cx="280" cy="140" r="16" fill="#d4af37" fillOpacity="0.1" stroke="#d4af37" strokeWidth="1" strokeDasharray="2" className="animate-ping" />
                  <circle cx="280" cy="140" r="5" fill="#d4af37" stroke="#000" strokeWidth="1.5" />
                </svg>

                {/* Map metadata overlay label */}
                <div className="absolute bottom-4 left-4 bg-black border border-white/10 rounded-none p-3 backdrop-blur-md text-[9px] space-y-1">
                  <div className="font-extrabold text-white tracking-widest uppercase">MAISON DE COUPE LA</div>
                  <div className="text-[#D4AF37] font-mono font-bold">COORD: 34.1974° N, 118.3790° W</div>
                </div>

                <span className="relative z-10 bg-[#D4AF37] text-black text-[10px] font-black uppercase tracking-[0.25em] py-2 px-5 rounded-none shadow-lg">
                  Hart St. Salon Hub
                </span>
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Customer Reviews / Testimonials dashboard */}
        <div className="lg:col-span-6 space-y-8">
          
          <div>
            <span className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-black uppercase font-mono block mb-3">PATRON APPRAISALS</span>
            <h3 className="text-xl lg:text-2xl font-black uppercase tracking-widest text-white">
              Verified Patron Testimonials
            </h3>
            <p className="text-xs text-white/55 mt-2 max-w-sm leading-relaxed">
              Read transparent experiences left by Beverly Hills locals, or submit your own review of our grooming services.
            </p>
          </div>

          {/* Search and Filters row */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            
            {/* Search Box */}
            <div className="relative flex-grow">
              <Search className="w-4 h-4 text-white/30 absolute left-3.5 top-3.5" />
              <input
                id="search-testimonials-input"
                type="text"
                placeholder="Search reviews (e.g. 'shave', 'Sophia')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-white/10 hover:border-white/20 focus:border-[#D4AF37] rounded-none py-3 pl-10 pr-4 text-xs text-white placeholder-white/25 outline-none transition-colors"
              />
            </div>

            {/* Star Filters dropdown menu selection */}
            <div className="shrink-0 flex items-center gap-2 bg-[#0A0A0A] border border-white/10 px-4 py-3 rounded-none">
              <span className="text-[8px] font-mono text-white/45 uppercase tracking-widest font-black">STARS:</span>
              <select
                id="star-testimonials-filter"
                value={starFilter}
                onChange={(e) => setStarFilter(Number(e.target.value))}
                className="bg-transparent text-xs text-[#D4AF37] font-black uppercase outline-none cursor-pointer"
              >
                <option value={0} className="bg-[#0A0A0A] text-white">All Stars</option>
                <option value={5} className="bg-[#0A0A0A] text-white">5 Stars Only</option>
                <option value={4} className="bg-[#0A0A0A] text-white">4 Stars & Over</option>
              </select>
            </div>

          </div>

          {/* Testimonial List scroll panel */}
          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1 scrollbar-thin">
            {filteredReviews.length > 0 ? (
              filteredReviews.map(rev => (
                <div
                  id={`review-item-card-${rev.id}`}
                  key={rev.id}
                  className="bg-[#0A0A0A] border border-white/5 p-5 rounded-none space-y-3"
                >
                  <div className="flex justify-between items-start text-xs">
                    <div>
                      <span className="font-extrabold uppercase tracking-wide text-white block">{rev.name}</span>
                      <span className="text-[9px] font-mono text-white/40 block mt-0.5 uppercase tracking-widest">{rev.location}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-[#D4AF37] font-bold text-[10px] tracking-widest">
                        {"⭐".repeat(rev.rating)}
                      </div>
                      <span className="text-[9px] text-white/30 block mt-1 font-mono uppercase">{rev.date}</span>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-white/70 italic font-light">
                    "{rev.review}"
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-black border border-white/10 rounded-none">
                <MessageSquare className="w-8 h-8 text-white/10 mx-auto mb-3" />
                <p className="text-xs text-white/40 uppercase tracking-widest font-light">No feedback matches details</p>
              </div>
            )}
          </div>

          {/* Add Review Accordion Panel */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-none p-5 md:p-6 text-left">
            <h4 className="text-xs font-black text-white mb-4 uppercase tracking-widest flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#D4AF37]" />
              <span>Leave Your Appraisal</span>
            </h4>

            {submittedReview ? (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-none text-xs flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Thank you! Your feedback has been logged securely for salon refinement.</span>
              </div>
            ) : (
              <form id="form-review-submit" onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] tracking-widest text-[#D4AF37] uppercase font-mono block mb-1.5 font-bold">Your Name</label>
                    <input
                      id="input-review-author"
                      type="text"
                      required
                      placeholder="E.g. Gregory P."
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-[#D4AF37] rounded-none p-3 text-xs text-white placeholder-white/25 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] tracking-widest text-[#D4AF37] uppercase font-mono block mb-1.5 font-bold">Satisfaction</label>
                    <select
                      id="input-review-rating-select"
                      value={userRating}
                      onChange={(e) => setUserRating(Number(e.target.value))}
                      className="w-full bg-black border border-white/10 focus:border-[#D4AF37] p-3 rounded-none text-xs text-[#D4AF37] font-black uppercase outline-none cursor-pointer"
                    >
                      <option value={5} className="bg-black text-white">5 Stars (Outstanding)</option>
                      <option value={4} className="bg-black text-white">4 Stars (Very Good)</option>
                      <option value={3} className="bg-black text-white">3 Stars (Satisfactory)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[9px] tracking-widest text-[#D4AF37] uppercase font-mono block mb-1.5 font-bold">Candid Testimony</label>
                  <textarea
                    id="input-review-content"
                    rows={2.5}
                    required
                    maxLength={300}
                    placeholder="We honor candid remarks. Sharing detail of the hot shave towels, style direction accuracy, or overall coffee comfort is appreciated..."
                    value={reviewBody}
                    onChange={(e) => setReviewBody(e.target.value)}
                    className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-[#D4AF37] rounded-none p-3 text-xs text-white placeholder-white/25 outline-none resize-none transition-colors"
                  />
                </div>

                <button
                  id="btn-submit-review"
                  type="submit"
                  className="bg-[#D4AF37] hover:bg-black hover:text-[#D4AF37] hover:border-[#D4AF37] border border-transparent text-black font-black uppercase tracking-[0.2em] text-[10px] py-4 px-6 rounded-none cursor-pointer transition-all shadow"
                >
                  Submit Testimony
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
