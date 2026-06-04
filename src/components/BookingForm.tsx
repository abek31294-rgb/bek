/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { SERVICES, BARBERS } from "../data";
import { Service, Barber, Booking } from "../types";
import { Calendar, Clock, User, Scissors, Check, Ticket, ChevronRight, X, Trash2, Shield, Sparkles } from "lucide-react";

interface BookingFormProps {
  preselectedService: Service | null;
  onClose: () => void;
  onBookingSuccess: () => void;
}

export default function BookingForm({ preselectedService, onClose, onBookingSuccess }: BookingFormProps) {
  const [step, setStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  
  // Form fields
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  // Storage and Tickets
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
      setStep(2); // Jump straight to Barber selection if service is preselected
    }
  }, [preselectedService]);

  // Generate next 14 business days starting today (May 29, 2026)
  const availableDates = (() => {
    const dates = [];
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    // Simulate current date matching May 29, 2026
    const baseDate = new Date("2026-05-29T10:00:00");
    
    for (let i = 0; i < 14; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);
      const isSunday = d.getDay() === 0;
      
      dates.push({
        formatted: d.toISOString().split("T")[0],
        dayOfWeek: daysOfWeek[d.getDay()],
        dayNum: d.getDate(),
        month: months[d.getMonth()],
        isClosed: isSunday
      });
    }
    return dates;
  })();

  const timeSlots = [
    { value: "09:00", label: "09:00 AM" },
    { value: "10:00", label: "10:00 AM", isPopular: true },
    { value: "11:00", label: "11:00 AM" },
    { value: "12:00", label: "12:00 PM" },
    { value: "13:00", label: "01:00 PM", isPopular: true },
    { value: "14:00", label: "02:00 PM" },
    { value: "15:00", label: "03:00 PM" },
    { value: "16:00", label: "04:00 PM", isPopular: true },
    { value: "17:00", label: "05:00 PM" },
    { value: "18:00", label: "06:00 PM" },
    { value: "19:00", label: "07:00 PM" }
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedBarber || !selectedDate || !selectedTime || !name || !email || !phone) return;

    // Generate ticket booking code
    const randCode = "MDC-" + Math.floor(1000 + Math.random() * 9000);
    const newBooking: Booking = {
      id: randCode,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      serviceId: selectedService.id,
      barberId: selectedBarber.id,
      date: selectedDate,
      time: selectedTime,
      notes: notes,
      createdAt: new Date().toISOString(),
      status: "confirmed"
    };

    // Save to local storage for persistence
    const currentBookings = JSON.parse(localStorage.getItem("mdc_bookings") || "[]");
    localStorage.setItem("mdc_bookings", JSON.stringify([...currentBookings, newBooking]));
    
    setConfirmedBooking(newBooking);
    setStep(5); // Ticket confirmed screen
    onBookingSuccess();
  };

  const handleCancelBooking = () => {
    if (!confirmedBooking) return;
    
    const currentBookings = JSON.parse(localStorage.getItem("mdc_bookings") || "[]");
    const updated = currentBookings.filter((b: Booking) => b.id !== confirmedBooking.id);
    localStorage.setItem("mdc_bookings", JSON.stringify(updated));
    
    // Reset booking state
    setConfirmedBooking(null);
    setSelectedService(null);
    setSelectedBarber(null);
    setSelectedDate("");
    setSelectedTime("");
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
    setStep(1);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div 
        id="booking-modal-container"
        className="relative bg-[#0A0A0A] border border-white/10 w-full max-w-4xl rounded-none shadow-2xl overflow-hidden text-left font-sans"
      >
        {/* Modal Close Button */}
        <button
          id="btn-close-booking"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-none bg-black border border-white/10 text-white/50 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[550px]">
          
          {/* Left Column Overview Panel (Hidden in ticket step 5) */}
          {step < 5 && (
            <div className="lg:col-span-4 bg-[#0A0A0A] p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] font-mono block mb-2 uppercase font-black">RESERVATIONS</span>
                <h3 className="text-xl font-black uppercase text-white mb-6">
                  Experience Curation
                </h3>
                
                {/* Progress Indicators */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-none flex items-center justify-center text-[10px] font-black ${step >= 1 ? "bg-[#D4AF37] text-black" : "bg-black text-white/40 border border-white/10"}`}>
                      {step > 1 ? <Check className="w-3 h-3" /> : "1"}
                    </div>
                    <span className={`text-[10px] uppercase tracking-widest ${step === 1 ? "text-[#D4AF37] font-black" : "text-white/45"}`}>Select Service</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-none flex items-center justify-center text-[10px] font-black ${step >= 2 ? "bg-[#D4AF37] text-black" : "bg-black text-white/40 border border-white/10"}`}>
                      {step > 2 ? <Check className="w-3 h-3" /> : "2"}
                    </div>
                    <span className={`text-[10px] uppercase tracking-widest ${step === 2 ? "text-[#D4AF37] font-black" : "text-white/45"}`}>Choose Barber</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-none flex items-center justify-center text-[10px] font-black ${step >= 3 ? "bg-[#D4AF37] text-black" : "bg-black text-white/40 border border-white/10"}`}>
                      {step > 3 ? <Check className="w-3 h-3" /> : "3"}
                    </div>
                    <span className={`text-[10px] uppercase tracking-widest ${step === 3 ? "text-[#D4AF37] font-black" : "text-white/45"}`}>Select Schedule</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-none flex items-center justify-center text-[10px] font-black ${step >= 4 ? "bg-[#D4AF37] text-black" : "bg-black text-white/40 border border-white/10"}`}>
                      "4"
                    </div>
                    <span className={`text-[10px] uppercase tracking-widest ${step === 4 ? "text-[#D4AF37] font-black" : "text-white/45"}`}>Your Profile</span>
                  </div>
                </div>
              </div>

              {/* Dynamic state receipt card summaries */}
              {(selectedService || selectedBarber) && (
                <div className="mt-8 pt-6 border-t border-white/5 bg-black/40 p-4 rounded-none border border-white/5 space-y-3.5">
                  <span className="text-[9px] text-[#D4AF37] tracking-widest uppercase font-mono block font-black">YOUR EXPERIENCE</span>
                  {selectedService && (
                    <div className="flex items-start gap-2.5">
                      <Scissors className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-white uppercase font-black tracking-wider leading-tight">{selectedService.name}</div>
                        <div className="text-[10px] text-white/50 font-mono mt-0.5">${selectedService.price} • {selectedService.duration} min</div>
                      </div>
                    </div>
                  )}
                  {selectedBarber && (
                    <div className="flex items-start gap-2.5">
                      <User className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-white uppercase font-black tracking-wider leading-tight">{selectedBarber.name}</div>
                        <div className="text-[10px] text-[#D4AF37] mt-0.5 uppercase tracking-widest font-bold text-[9px]">{selectedBarber.role}</div>
                      </div>
                    </div>
                  )}
                  {selectedDate && selectedTime && (
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <div className="text-xs text-[#D4AF37] uppercase font-bold tracking-wider">
                        {selectedDate} at {selectedTime}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <p className="text-[9px] leading-relaxed text-white/30 font-mono mt-4 uppercase">
                * All reservations include complementary premium drinks & high-speed Wi-Fi.
              </p>
            </div>
          )}

          {/* Right Column Wizard Screens */}
          <div className={`${step < 5 ? "lg:col-span-8" : "lg:col-span-12"} p-6 md:p-8 flex flex-col justify-between bg-black/40`}>
            
            {/* Step 1: Select Service */}
            {step === 1 && (
              <div>
                <h4 className="text-xs font-black uppercase text-white mb-4 tracking-widest">
                  1. Match Your Service
                </h4>
                <div className="grid grid-cols-1 gap-3 max-h-[360px] overflow-y-auto pr-1">
                  {SERVICES.map(s => (
                    <button
                      id={`booking-svc-btn-${s.id}`}
                      key={s.id}
                      onClick={() => {
                        setSelectedService(s);
                        setStep(2);
                      }}
                      className={`flex items-start justify-between p-4 rounded-none border text-left transition-all cursor-pointer ${
                        selectedService?.id === s.id
                          ? "bg-[#D4AF37]/15 border-[#D4AF37] shadow"
                          : "bg-black border-white/5 hover:border-[#D4AF37]/35"
                      }`}
                    >
                      <div className="max-w-[70%]">
                        <span className="font-extrabold text-xs uppercase tracking-wider text-white block">{s.name}</span>
                        <p className="text-[10px] text-white/50 line-clamp-1 mt-1 font-light tracking-wide">{s.description}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-[#D4AF37] font-black text-xs block">${s.price}</span>
                        <span className="text-[9px] text-[#D4AF37] block mt-1 uppercase tracking-widest font-bold">{s.duration} min</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Choose Barber */}
            {step === 2 && (
              <div>
                <h4 className="text-xs font-black uppercase text-white mb-4 tracking-widest flex items-center justify-between">
                  <span>2. Select Master Barber</span>
                  {selectedService && (
                    <button 
                      onClick={() => setStep(1)} 
                      className="text-[9px] uppercase font-black text-[#D4AF37] hover:underline hover:text-white transition-all tracking-wider"
                    >
                      ← Change service
                    </button>
                  )}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {BARBERS.map(b => (
                    <button
                      id={`booking-barber-btn-${b.id}`}
                      key={b.id}
                      onClick={() => {
                        setSelectedBarber(b);
                        setStep(3);
                      }}
                      className={`p-5 rounded-none border text-left flex flex-col justify-between h-[230px] transition-all relative overflow-hidden cursor-pointer ${
                        selectedBarber?.id === b.id
                          ? "bg-[#D4AF37]/15 border-[#D4AF37]"
                          : "bg-black border-white/5 hover:border-[#D4AF37]/35"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-9 h-9 rounded-none bg-black border border-white/10 flex items-center justify-center font-bold text-xs text-[#D4AF37] shrink-0 font-mono">
                            {b.avatar}
                          </div>
                          <div>
                            <span className="font-black text-xs uppercase tracking-wider text-white block leading-tight">{b.name}</span>
                            <span className="text-[9px] text-[#D4AF37] uppercase tracking-widest block font-bold mt-0.5 truncate max-w-[120px]">{b.role}</span>
                          </div>
                        </div>

                        <p className="text-[11px] text-white/55 leading-relaxed line-clamp-3 font-light">
                          {b.bio}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/5 flex items-center justify-between mt-auto">
                        <span className="text-[10px] font-bold text-[#D4AF37] flex items-center gap-0.5 font-mono">
                          ⭐ {b.rating}
                        </span>
                        <span className="text-[8px] uppercase tracking-widest text-[#D4AF37] font-mono leading-none">
                          {b.specialty[0]}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Date & Calendar Picker */}
            {step === 3 && (
              <div>
                <h4 className="text-xs font-black uppercase text-white mb-2 tracking-widest flex items-center justify-between">
                  <span>3. Pick Schedule</span>
                  <button 
                    onClick={() => setStep(2)} 
                    className="text-[9px] uppercase font-black text-[#D4AF37] hover:underline hover:text-white transition-all tracking-wider"
                  >
                    ← Change Barber
                  </button>
                </h4>
                
                {/* Visual day scroller calendar */}
                <span className="text-[9px] uppercase text-white/40 font-mono tracking-widest block mb-3">DAY CHOICE</span>
                <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-thin max-w-full">
                  {availableDates.map(day => (
                    <button
                      id={`day-select-btn-${day.formatted}`}
                      key={day.formatted}
                      disabled={day.isClosed}
                      onClick={() => {
                        setSelectedDate(day.formatted);
                        setSelectedTime(""); // Reset selected time
                      }}
                      className={`flex flex-col items-center justify-center p-3.5 rounded-none border text-center shrink-0 min-w-[70px] transition-all cursor-pointer ${
                        day.isClosed
                          ? "bg-black/90 border-transparent text-white/10 opacity-30 cursor-not-allowed"
                          : selectedDate === day.formatted
                            ? "bg-[#D4AF37] border-[#D4AF37] text-black font-black"
                            : "bg-black border-white/5 hover:border-[#D4AF37] text-white"
                      }`}
                    >
                      <span className="text-[9px] uppercase tracking-wider opacity-80 font-bold">{day.dayOfWeek}</span>
                      <span className="text-base font-black mt-1.5">{day.dayNum}</span>
                      <span className="text-[9px] uppercase tracking-wider opacity-60 mt-1 font-bold">{day.isClosed ? "Closed" : day.month}</span>
                    </button>
                  ))}
                </div>

                {/* Grid of timeslots */}
                {selectedDate ? (
                  <div>
                    <span className="text-[9px] uppercase text-white/40 font-mono tracking-widest block mb-3 mt-4">
                      AVAILABLE HOURS (PACIFIC STANDARD TIME)
                    </span>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-[160px] overflow-y-auto pr-1">
                      {timeSlots.map(time => (
                        <button
                          id={`time-select-btn-${time.value}`}
                          key={time.value}
                          onClick={() => setSelectedTime(time.value)}
                          className={`py-3 px-3 text-[10px] rounded-none border text-center relative transition-all uppercase tracking-widest font-black cursor-pointer ${
                            selectedTime === time.value
                              ? "bg-[#D4AF37] border-[#D4AF37] text-black font-bold"
                              : "bg-black border-white/5 text-white hover:border-[#D4AF37]"
                          }`}
                        >
                          {time.label}
                          {time.isPopular && selectedTime !== time.value && (
                            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-[#D4AF37]" title="Popular Slot" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-10 bg-black/60 border border-white/5 rounded-none mt-6">
                    <Calendar className="w-8 h-8 text-white/10 mx-auto mb-3" />
                    <p className="text-xs text-white/40 font-light uppercase tracking-wider">Choose a date from the calendar to view available appointments</p>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Your Profile Information */}
            {step === 4 && (
              <div>
                <h4 className="text-xs font-black uppercase text-white mb-4 tracking-widest flex items-center justify-between font-sans">
                  <span>4. Personal Profile</span>
                  <button 
                    onClick={() => setStep(3)} 
                    className="text-[9px] uppercase font-black text-[#D4AF37] hover:underline hover:text-white transition-all tracking-wider"
                  >
                    ← Change date
                  </button>
                </h4>
                <form id="form-booking-submit" onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] tracking-widest text-[#D4AF37] uppercase font-mono block mb-1.5 font-bold">Full Name *</label>
                      <input
                        id="input-customer-name"
                        type="text"
                        required
                        placeholder="Johnathan Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-[#D4AF37] rounded-none p-3.5 text-xs text-white placeholder-white/25 outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] tracking-widest text-[#D4AF37] uppercase font-mono block mb-1.5 font-bold">Phone Number *</label>
                      <input
                        id="input-customer-phone"
                        type="tel"
                        required
                        placeholder="(310) 555-0199"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-[#D4AF37] rounded-none p-3.5 text-xs text-white placeholder-white/25 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] tracking-widest text-[#D4AF37] uppercase font-mono block mb-1.5 font-bold">Email Address *</label>
                    <input
                      id="input-customer-email"
                      type="email"
                      required
                      placeholder="john.doe@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-[#D4AF37] rounded-none p-3.5 text-xs text-white placeholder-white/25 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] tracking-widest text-[#D4AF37] uppercase font-mono block mb-1.5 font-bold">Styling Preferences / Notes (Optional)</label>
                    <textarea
                      id="input-customer-notes"
                      rows={2}
                      placeholder="E.g. low razor skin fade, keeping beard long, prefer sparkling water or coffee..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-[#D4AF37] rounded-none p-3.5 text-xs text-white placeholder-white/25 outline-none resize-none transition-colors"
                    />
                  </div>

                  <button
                    id="submit-reserve-btn"
                    type="submit"
                    className="w-full bg-[#D4AF37] hover:bg-black hover:text-[#D4AF37] hover:border-[#D4AF37] text-black border border-transparent font-black uppercase tracking-[0.2em] text-xs py-4 px-6 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer shadow"
                  >
                    Confirm Experience Placement
                    <Ticket className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}

            {/* Step 5: High Fidelity Digital Luxury Ticket confirmed screen */}
            {step === 5 && confirmedBooking && (
              <div className="py-2 text-center select-none animate-fade-in font-sans">
                
                {/* Success Indicator */}
                <div className="w-12 h-12 rounded-none bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6 animate-pulse" />
                </div>
                
                <h3 className="text-xl font-black uppercase text-white mb-2 tracking-widest">Bespoke Experience Locked</h3>
                <p className="text-xs text-white/55 max-w-md mx-auto mb-6 font-light uppercase tracking-wide">
                  We look forward to curating your perfect look. Present this personalized boarding voucher on arrival.
                </p>

                {/* THE DIGITAL LUXURY TICKET CONTAINER */}
                <div 
                  id="confirmed-boarding-ticket" 
                  className="relative max-w-lg mx-auto bg-[#0A0A0A] border border-white/10 rounded-none p-6 md:p-8 space-y-6 text-left shadow-2xl"
                >
                  {/* Decorative Notch left & right (classic movie ticket feel) */}
                  <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-black border border-white/10 z-10" />
                  <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-black border border-white/10 z-10" />

                  {/* Ticket Header */}
                  <div className="flex justify-between items-start border-b border-white/10 pb-4">
                    <div>
                      <span className="text-xs uppercase tracking-widest font-black text-white block">
                        MAISON DE COUPE
                      </span>
                      <span className="text-[9px] font-mono tracking-widest text-[#D4AF37] block uppercase font-bold mt-1">
                        BEVERLY HILLS, LOS ANGELES
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[8px] font-mono tracking-widest text-white/40 block uppercase">VOUCHER CODE</span>
                      <span className="text-xs font-bold text-[#D4AF37] font-mono tracking-wider">{confirmedBooking.id}</span>
                    </div>
                  </div>

                  {/* Core Scheduling Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[8px] font-mono tracking-widest text-white/40 block uppercase">GENTLEMAN CLIENT</span>
                      <span className="text-xs font-bold text-white block mt-1 truncate uppercase tracking-wide">{confirmedBooking.customerName}</span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono tracking-widest text-white/40 block uppercase">MASTER CRAFTSMAN</span>
                      <span className="text-xs font-bold text-white block mt-1 truncate uppercase tracking-wide">{selectedBarber?.name}</span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono tracking-widest text-white/40 block uppercase">DATE SCHEDULE</span>
                      <span className="text-xs font-bold text-white block mt-1">{confirmedBooking.date}</span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono tracking-widest text-white/40 block uppercase">SESSION TIME</span>
                      <span className="text-xs font-bold text-[#D4AF37] block mt-1 font-mono tracking-wide">{confirmedBooking.time}</span>
                    </div>
                  </div>

                  {/* Selected service metadata with absolute spacing */}
                  <div className="bg-black p-4 rounded-none border border-white/5 flex justify-between items-center text-xs">
                    <div>
                      <span className="font-black text-white block uppercase tracking-wider">{selectedService?.name}</span>
                      <span className="text-[10px] text-white/40 block mt-0.5">{selectedService?.duration} minute therapy</span>
                    </div>
                    <span className="font-mono font-bold text-[#D4AF37] text-sm whitespace-nowrap">
                      ${selectedService?.price}
                    </span>
                  </div>

                  {/* Virtual Barcode Styling */}
                  <div className="pt-4 border-t border-dashed border-white/10">
                    <div className="flex flex-col items-center justify-center gap-1.5">
                      <div className="flex items-center justify-center space-x-[2.5px] h-9 opacity-80 w-full px-4 overflow-hidden">
                        {[4, 1, 3, 1, 2, 4, 1, 3, 2, 4, 1, 2, 4, 1, 3, 1, 2, 4, 1, 3, 2, 4, 1, 2, 4, 1, 3, 2, 4, 1, 2, 4].map((w, idx) => (
                          <div
                            key={idx}
                            className="bg-white/40 shrink-0 h-full"
                            style={{ width: `${w * 1.5}px` }}
                          />
                        ))}
                      </div>
                      <span className="text-[9px] font-mono tracking-[0.3em] text-white/30 text-center uppercase">
                        {confirmedBooking.id}-{confirmedBooking.time.replace(":", "")}
                      </span>
                    </div>
                  </div>

                </div>

                {/* Ticket Buttons (Copy and Cancel) */}
                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8 max-w-md mx-auto">
                  <button
                    id="btn-print-voucher"
                    onClick={() => {
                      navigator.clipboard.writeText(confirmedBooking.id);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="bg-black border border-white/10 hover:border-[#D4AF37]/30 text-white hover:text-[#D4AF37] text-xs font-black uppercase tracking-widest py-3.5 px-6 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer relative"
                  >
                    {copied ? "Code Copied!" : "Copy Experience Code"}
                  </button>
                  <button
                    id="btn-cancel-reservation"
                    onClick={handleCancelBooking}
                    className="bg-red-500/5 hover:bg-neutral-900 border border-red-500/20 hover:border-red-500 text-red-400 text-xs font-black uppercase tracking-widest py-3.5 px-6 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4 shrink-0" />
                    Cancel Grooming Appointment
                  </button>
                </div>
              </div>
            )}

            {/* Step navigation handles (Skip for Step 4 & 5) */}
            {step < 4 && (
              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
                <button
                  id="wizard-back-btn"
                  disabled={step === 1}
                  onClick={() => setStep(step - 1)}
                  className={`text-[10px] uppercase tracking-widest font-black transition-all cursor-pointer ${
                    step === 1 ? "text-white/15 cursor-not-allowed" : "text-white/40 hover:text-[#D4AF37]"
                  }`}
                >
                  Back
                </button>
                
                <button
                  id="wizard-forward-btn"
                  disabled={
                    (step === 1 && !selectedService) ||
                    (step === 2 && !selectedBarber) ||
                    (step === 3 && (!selectedDate || !selectedTime))
                  }
                  onClick={() => setStep(step + 1)}
                  className="bg-black border border-white/5 hover:border-[#D4AF37]/30 disabled:border-transparent disabled:opacity-30 disabled:text-white/10 font-black uppercase tracking-widest text-[9px] py-3 px-5 rounded-none text-[#D4AF37] disabled:hover:text-white/15 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  Next Step
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
