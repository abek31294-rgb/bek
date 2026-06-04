/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ConsultationResponse, Service } from "../types";
import { useLanguage } from "../context/LanguageContext";
import { Sparkles, BrainCircuit, Star, ArrowRight, UserCheck, HelpCircle, Scissors, ThumbsUp } from "lucide-react";

interface StyleConsultantProps {
  onSelectRecommendedService: (serviceName: string) => void;
}

export default function StyleConsultant({ onSelectRecommendedService }: StyleConsultantProps) {
  const { t, language } = useLanguage();
  const [faceShape, setFaceShape] = useState<string>("oval");
  const [hairType, setHairType] = useState<string>("thick");
  const [stylePreference, setStylePreference] = useState<string>("modern");
  const [additionalDetails, setAdditionalDetails] = useState<string>("");
  
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);
  const [result, setResult] = useState<ConsultationResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const faceShapes = [
    { 
      id: "oval", 
      label: language === "es" ? "Forma Ovalada" : language === "ru" ? "Овальная Форма" : "Oval Shape", 
      desc: language === "es" ? "Largo mayor que el ancho; frente equilibrada y barbilla redonda." : language === "ru" ? "Вытянутый овал, сбалансированный лоб и закругленный подбородок." : "Length greater than width; balanced forehead & rounded chin." 
    },
    { 
      id: "round", 
      label: language === "es" ? "Forma Redonda" : language === "ru" ? "Круглая Форма" : "Round Shape", 
      desc: language === "es" ? "Largo y ancho similares; pómulos suaves e inclinados." : language === "ru" ? "Приблизительно равные длина и ширина, округлые щеки и мягкие углы." : "Equal length & width; soft cheek curves, softer jaw corners." 
    },
    { 
      id: "square", 
      label: language === "es" ? "Forma Cuadrada" : language === "ru" ? "Квадратная Форма" : "Square Shape", 
      desc: language === "es" ? "Proporciones iguales; mandíbula fuerte, muy angular." : language === "ru" ? "Равные пропорции, выраженная мужественная челюсть и резкие углы." : "Equal proportions; strong sharp, highly angular jaw width." 
    },
    { 
      id: "heart", 
      label: language === "es" ? "Forma de Corazón" : language === "ru" ? "Сердцевидная Форма" : "Heart Shape", 
      desc: language === "es" ? "La frente es más ancha; se estrecha hacia una barbilla puntiaguda." : language === "ru" ? "Широкий лоб, сужающийся книзу силуэт лица с острым подбородком." : "Forehead is widest; face tapers downwards to a sharp pointed chin." 
    },
    { 
      id: "oblong", 
      label: language === "es" ? "Forma Oblonga" : language === "ru" ? "Вытянутая Форма" : "Oblong Shape", 
      desc: language === "es" ? "Perfil alto; frente equilibrada y mejillas planas." : language === "ru" ? "Вытянутый силуэт лица со сбалансированным лбом и прямыми щеками." : "Particularly tall profile; balanced forehead & flat cheek sides." 
    }
  ];

  const hairTypes = [
    { id: "straight", label: language === "es" ? "Cabello Lacio" : language === "ru" ? "Прямые Волосы" : "Straight Hair" },
    { id: "wavy", label: language === "es" ? "Cabello Ondulado" : language === "ru" ? "Волнистые Волосы" : "Wavy Texture" },
    { id: "curly", label: language === "es" ? "Cabello Rizado" : language === "ru" ? "Кудрявые Волосы" : "Curly Curls" },
    { id: "thick", label: language === "es" ? "Grueso y Áspero" : language === "ru" ? "Густые и Жесткие" : "Thick & Coarse" },
    { id: "thin", label: language === "es" ? "Fino y Delgado" : language === "ru" ? "Тонкие и Редкие" : "Fine & Thinning" }
  ];

  const stylePreferences = [
    { 
      id: "classic", 
      label: language === "es" ? "El Caballero Clásico" : language === "ru" ? "Классический Джентльмен" : "The Classic Gent", 
      desc: language === "es" ? "Peinados elegantes hacia atrás, raya lateral limpia y cortes atemporales." : language === "ru" ? "Гладко уложенные назад прически, ровные боковые проборы и силуэты ретро." : "Refined slick-backs, clean side parts and timeless tapers." 
    },
    { 
      id: "modern", 
      label: language === "es" ? "La Silueta Moderna" : language === "ru" ? "Современный Силуэт" : "The Modern Silhouette", 
      desc: language === "es" ? "Cortes texturizados, degradados limpios al cuello y flequillos despeinados." : language === "ru" ? "Текстурированные кропы, аккуратные скин-фейды и растрепанные челки." : "Texturized hair crops, clean skin fades, and messy top quiffs." 
    },
    { 
      id: "bold", 
      label: language === "es" ? "El Toque Audaz" : language === "ru" ? "Смелый Стиль" : "The Bold Edge", 
      desc: language === "es" ? "Crestas afiladas, contrastes visuales altos y diseños creativos." : language === "ru" ? "Острые могавки, смелые узоры, выбритые линии и резкие переходы." : "Sharp mohawks, high visual skin contrasts, and creative designs." 
    },
    { 
      id: "artistic", 
      label: language === "es" ? "Flujo Largo de Tijera" : language === "ru" ? "Свободная Стрижка Ножницами" : "Longer Scissor Flow", 
      desc: language === "es" ? "Flujos naturales medianamente largos, rizos despeinados y estilos shag." : language === "ru" ? "Элегантное скольжение ножниц, каскад, естественные кудри средней длины." : "Medium-long natural flows, messy curls, shag styles." 
    }
  ];

  const loadingSteps = [
    language === "es" ? "Analizando las proporciones de geometría facial..." : language === "ru" ? "Анализируем геометрию и пропорции лица..." : "Analyzing facial geometry ratios...",
    language === "es" ? "Calculando variables de densidad de folículos..." : language === "ru" ? "Рассчитываем густоту волосяного покрова..." : "Calculating hair follicle crown density variables...",
    language === "es" ? "Buscando catálogos premium de maestros barberов..." : language === "ru" ? "Сопоставляем данные с каталогами лучших мастеров..." : "Sifting through master stylists' premium catalogs...",
    language === "es" ? "Perfeccionando las recomendaciones personalizadas..." : language === "ru" ? "Формируем персональную формулу ухода и стайлинга..." : "Polishing custom grooming formulation recommendations..."
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (loading) {
      setLoadingStep(0);
      const interval = setInterval(() => {
        setLoadingStep(prev => {
          if (prev >= loadingSteps.length - 1) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 1100);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setResult(null);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          faceShape,
          hairType,
          stylePreference,
          additionalDetails: additionalDetails || "None",
          locale: language
        })
      });

      if (!response.ok) {
        throw new Error(t("errCalibration"));
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setErrorMsg(err?.message || t("errCompiling"));
    } finally {
      // Small timeout to allow the final polish step step to be appreciated visually
      setTimeout(() => {
        setLoading(false);
      }, 600);
    }
  };

  return (
    <section id="consultant" className="py-24 px-4 md:px-8 bg-[#0A0A0A] relative border-b border-white/5 overflow-hidden">
      {/* Background watermark number */}
      <div className="absolute -top-16 -right-16 text-[320px] font-black leading-none text-white/[0.012] select-none pointer-events-none font-sans tracking-tighter">
        04
      </div>
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full filter blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.4em] text-[#D4AF37] font-black uppercase font-mono block mb-4">{t("consultantSubtitle")}</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-white mb-6">
            {t("consultantTitle")}
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mb-6" />
          <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
            {t("consultantDescription")}
          </p>
        </div>

        {/* Loading Overlay State */}
        {loading && (
          <div className="max-w-3xl mx-auto bg-black border border-white/10 rounded-none p-12 text-center shadow-xl flex flex-col items-center justify-center min-h-[350px] animate-pulse">
            <div className="relative mb-6">
              <BrainCircuit className="w-12 h-12 text-[#D4AF37] animate-spin" />
              <Sparkles className="w-5 h-5 text-yellow-200 absolute -top-1 -right-1 animate-ping" />
            </div>
            <h4 className="text-sm font-black uppercase tracking-[0.25em] text-white mb-2">{t("loadingSuite")}</h4>
            <p className="text-[10px] text-[#D4AF37] font-mono tracking-widest mb-4 uppercase font-black">{t("loadingCalibrating")}</p>
            <div className="max-w-xs w-full bg-neutral-900 h-1 rounded-none overflow-hidden mb-6 border border-white/10">
              <div 
                className="bg-[#D4AF37] h-full transition-all duration-1000" 
                style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
              />
            </div>
            <p className="text-sm font-bold text-white min-h-[24px]">
              {loadingSteps[loadingStep]}
            </p>
          </div>
        )}

        {/* Configuration Questionnaire (Hidden when loading or showing result) */}
        {!loading && !result && (
          <form 
            id="consultant-config-form"
            onSubmit={handleConsultSubmit} 
            className="max-w-4xl mx-auto bg-[#0A0A0A] border border-white/10 rounded-none p-6 md:p-10 shadow-xl space-y-10"
          >
            {/* Step 1: Face Shape Selector */}
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] font-black uppercase block font-sans">{t("stepFace")}</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {faceShapes.map(shape => (
                  <button
                    id={`diag-shape-${shape.id}`}
                    key={shape.id}
                    type="button"
                    onClick={() => setFaceShape(shape.id)}
                    className={`p-5 rounded-none border text-left flex flex-col justify-between transition-all cursor-pointer h-36 ${
                      faceShape === shape.id
                        ? "bg-[#D4AF37]/10 border-[#D4AF37] text-white"
                        : "bg-black/60 border-white/5 hover:border-white/15 text-white/70"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2 w-full">
                      <span className="text-xs uppercase tracking-wider font-black">{shape.label}</span>
                      {faceShape === shape.id && <ThumbsUp className="w-4 h-4 text-[#D4AF37] shrink-0 animate-pulse" />}
                    </div>
                    <p className="text-[11px] text-white/50 leading-relaxed font-light">{shape.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Hair Type Selector */}
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] font-black uppercase block font-sans">{t("stepHair")}</span>
              <div className="flex flex-wrap gap-2.5">
                {hairTypes.map(hair => (
                  <button
                    id={`diag-hair-${hair.id}`}
                    key={hair.id}
                    type="button"
                    onClick={() => setHairType(hair.id)}
                    className={`px-5 py-3.5 rounded-none border text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                      hairType === hair.id
                        ? "bg-[#D4AF37] border-[#D4AF37] text-black font-black"
                        : "bg-black border-white/5 text-white/50 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {hair.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Style Preferences Selector */}
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] font-black uppercase block font-sans">{t("stepStyle")}</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stylePreferences.map(style => (
                  <button
                    id={`diag-pref-${style.id}`}
                    key={style.id}
                    type="button"
                    onClick={() => setStylePreference(style.id)}
                    className={`p-5 rounded-none border text-left flex flex-col transition-all cursor-pointer min-h-[110px] ${
                      stylePreference === style.id
                        ? "bg-[#D4AF37]/10 border-[#D4AF37] text-white"
                        : "bg-black/60 border-white/5 hover:border-white/15 text-white/70"
                    }`}
                  >
                    <span className="text-xs font-black uppercase tracking-wider text-[#D4AF37] block mb-2">{style.label}</span>
                    <p className="text-[11px] text-white/50 leading-relaxed font-light">{style.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Optional Notes & Textbox */}
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] font-black uppercase block font-sans">{t("stepNotes")}</span>
              <textarea
                id="consultant-additional-notes"
                rows={3}
                placeholder={t("notesPlaceholder")}
                value={additionalDetails}
                onChange={(e) => setAdditionalDetails(e.target.value)}
                className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-[#D4AF37] rounded-none p-4 text-xs text-white placeholder-white/20 outline-none resize-none transition-colors"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-red-400 font-mono text-center">{errorMsg}</p>
            )}

            <button
              id="btn-run-style-ai"
              type="submit"
              className="w-full bg-[#D4AF37] hover:bg-black hover:text-[#D4AF37] hover:border-[#D4AF37] text-black font-black uppercase tracking-[0.25em] text-xs py-4 px-6 rounded-none border border-transparent transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-md"
            >
              {t("btnRunAi")}
              <BrainCircuit className="w-4.5 h-4.5" />
            </button>

          </form>
        )}

        {/* High-fidelity custom style blueprint recommendation results */}
        {!loading && result && (
          <div className="max-w-4xl mx-auto bg-black border border-[#D4AF37]/40 rounded-none p-6 md:p-10 shadow-2xl space-y-8 animate-fade-in relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#D4AF37] text-black text-[9px] font-black uppercase tracking-widest py-1.5 px-4 rounded-none flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> {language === "es" ? "Personalizado" : language === "ru" ? "Индивидуальный" : "Personalized"}
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 pb-6 gap-4">
              <div className="text-left">
                <span className="text-[9px] tracking-[0.25em] text-white/40 font-mono uppercase">{t("resultLabel")}</span>
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mt-2 font-sans tracking-tight">
                  {t("resultSubtitle")}
                </h3>
              </div>
              <button
                id="btn-consultant-reset"
                onClick={() => setResult(null)}
                className="text-[10px] text-[#D4AF37] hover:underline hover:text-white self-start uppercase tracking-wider font-mono font-black"
              >
                {t("btnResetConsultant")}
              </button>
            </div>

            {/* Custom recommendations columns split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start text-left">
              
              {/* Left Column Cut and Beard */}
              <div className="space-y-6">
                
                {/* Haircut Card details */}
                <div className="bg-[#0A0A0A] p-5 border border-white/10 rounded-none relative">
                  <div className="flex items-center gap-2.5 text-[#D4AF37] mb-3.5">
                    <Scissors className="w-5 h-5 shrink-0" />
                    <span className="text-[9px] tracking-widest font-mono uppercase block font-black">{t("resultCutLabel")}</span>
                  </div>
                  <h4 className="text-sm font-black uppercase text-white mb-2">{result.recommendedCut.name}</h4>
                  <p className="text-xs leading-relaxed text-white/60 mb-4 font-light">{result.recommendedCut.description}</p>
                  <p className="text-[11px] leading-relaxed text-[#D4AF37] font-bold italic border-l-2 border-[#D4AF37] pl-3">
                    {result.recommendedCut.suitability}
                  </p>
                </div>

                {/* Beard styling details */}
                <div className="bg-[#0A0A0A] p-5 border border-white/10 rounded-none">
                  <div className="flex items-center gap-2.5 text-[#D4AF37] mb-3.5">
                    <UserCheck className="w-5 h-5 shrink-0" />
                    <span className="text-[9px] tracking-widest font-mono uppercase block font-black">{t("resultBeardLabel")}</span>
                  </div>
                  <h4 className="text-sm font-black uppercase text-white mb-2">{result.recommendedBeard.name}</h4>
                  <p className="text-xs leading-relaxed text-white/60 font-light">{result.recommendedBeard.description}</p>
                </div>

              </div>

              {/* Right Column styling steps and recommendations */}
              <div className="space-y-6">
                
                {/* Pro Tips Cards */}
                <div className="p-5 border border-white/10 bg-black rounded-none">
                  <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase mb-3 font-black">{t("resultTipsLabel")}</span>
                  <ul className="space-y-3">
                    {result.stylingTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-white/70 leading-relaxed font-light">
                        <span className="text-[#D4AF37] font-bold mt-0.5 shrink-0">{idx + 1}.</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Boutique custom pairings */}
                <div className="p-5 border border-white/10 bg-black rounded-none">
                  <span className="text-[8px] font-mono text-white/30 tracking-widest block uppercase mb-3.5 font-black">{t("resultProductsLabel")}</span>
                  <div className="space-y-4 font-sans">
                    {result.recommendedProducts.map((prod, idx) => (
                      <div key={idx} className="bg-neutral-900/60 p-3.5 border border-white/5 flex flex-col justify-between gap-1 rounded-none">
                        <span className="font-black tracking-wider text-xs uppercase text-white">{prod.name}</span>
                        <p className="text-[11px] leading-relaxed text-white/50 mt-0.5 font-light">{prod.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Quick transition back booking selection CTA */}
            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
              <div className="text-left">
                <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase block">{t("nextRec")}</span>
                <p className="text-xs text-white/60 mt-1 font-light">{t("nextRecDesc")}</p>
              </div>
              <button
                id="btn-reserve-recommended-ai"
                onClick={() => onSelectRecommendedService(result.recommendedCut.name)}
                className="bg-[#D4AF37] hover:bg-black hover:text-[#D4AF37] border border-transparent hover:border-[#D4AF37] text-black font-black uppercase tracking-widest text-[11px] py-4 px-6 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer shadow active:scale-95"
              >
                {t("btnReserveRecommended")}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
