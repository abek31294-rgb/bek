import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Send, X, Bot, Sparkles, User, Calendar, MapPin, Minimize2, MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export default function ChatBot() {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isEs = language === "es";
  const isRu = language === "ru";

  // Localized texts
  const botTitle = isEs ? "Alym Concierge" : isRu ? "Alym Консьерж" : "Alym Concierge";
  const botIntro = isEs ? "Soporte Digital" : isRu ? "Цифровой Помощник" : "Digital Elite Representative";
  const placeholderText = isEs ? "Pregunte sobre servicios, horarios..." : isRu ? "Спросите о стрижках, графике..." : "Inquire about grooming, hours...";
  const welcomeText = isEs
    ? "Saludos, distinguido caballero. Soy el conserje digital de Alym Barbershop. ¿En qué puedo asistirle hoy con sus reservas, servicios premium o consultas de estilo?"
    : isRu
    ? "Приветствую вас, уважаемый гость. Я цифровой консьерж Alym Barbershop на Харт-Стрит. Как я могу помочь вам в выборе премиальных услуг, записи или стиля?"
    : "Greetings, distinguished gentleman. I am the digital concierge of Alym Barbershop. How may I assist you with your grooming reservation, premium services, or style consulting today?";

  // Quick Action Prompts
  const quickActions = [
    {
      label: isEs ? "💵 Precios y Barbería" : isRu ? "💵 Услуги и цены" : "💵 Services & Prices",
      prompt: isEs ? "¿Cuáles son sus servicios y precios?" : isRu ? "Какие у вас услуги и цены?" : "What are your services and pricing details?"
    },
    {
      label: isEs ? "📍 Dirección y Horas" : isRu ? "📍 Адрес и время" : "📍 Address & Hours",
      prompt: isEs ? "¿Cuál es su dirección exacta y horario de atención?" : isRu ? "Какой у вас точный адрес и часы работы?" : "What is your exact location and schedule?"
    },
    {
      label: isEs ? "✨ Recomendación de Estilo" : isRu ? "✨ Совет по стилю" : "✨ Style Consultation",
      prompt: isEs ? "¿Me pueden recomendar un estilo según mi forma de cara?" : isRu ? "Как мне подобрать идеальную прическу?" : "How can I find the correct haircut for my face shape?"
    }
  ];

  // Initialize messages with welcome message when language changes
  useEffect(() => {
    setMessages([
      {
        id: "welcome-msg",
        role: "assistant",
        content: welcomeText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  }, [language, welcomeText]);

  // Handle auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsLoading(true);

    try {
      const history = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: history,
          locale: language
        })
      });

      if (!response.ok) {
        throw new Error("Network response error");
      }

      const data = await response.json();
      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        content: data.reply || "Apologies, I experienced an unexpected connection issue.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, botResponse]);
    } catch (err) {
      console.error("Chat error:", err);
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        role: "assistant",
        content: isEs 
          ? "Mis disculpas más sinceras. No he podido conectar con el servidor central de Alym Barbershop. Por favor, intente de nuevo en unos instantes." 
          : isRu 
          ? "Примите глубочайшие извинения. Не удалось связаться с главным сервером Alym Barbershop. Пожалуйста, повторите попытку в скором времени." 
          : "My deepest apologies, sir. I was unable to connect with research stations. Please try again or locate our address for direct touch.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Buttons Container */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {/* WhatsApp Premium Contact Trigger */}
        <motion.a
          id="whatsapp-trigger-button"
          href="https://wa.me/18182452033"
          target="_blank"
          rel="noopener noreferrer"
          className="relative group p-4 rounded-full shadow-2xl transition-all duration-300 border bg-black text-[#25D366] border-white/10 hover:border-[#25D366]/55 flex items-center justify-center cursor-pointer focus:outline-none"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title={isEs ? "Contactar por WhatsApp" : isRu ? "Связаться в WhatsApp" : "Contact via WhatsApp"}
        >
          <MessageCircle className="w-6 h-6" />
          
          {/* Tooltip */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-black/95 border border-[#25D366]/20 py-2 px-3.5 rounded-none text-[9px] uppercase tracking-widest font-mono text-[#25D366] whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200">
            {isEs ? "WhatsApp: (818) 245-2033" : isRu ? "WhatsApp: (818) 245-2033" : "WhatsApp: (818) 245-2033"}
          </span>
        </motion.a>

        {/* Floating Chat Trigger Button */}
        <motion.button
          id="chatbot-trigger-button"
          onClick={() => setIsOpen(!isOpen)}
          className={`relative group p-4 rounded-full shadow-2xl transition-all duration-300 border focus:outline-none flex items-center justify-center cursor-pointer ${
            isOpen 
              ? "bg-[#D4AF37] text-black border-[#D4AF37]" 
              : "bg-black text-[#D4AF37] border-white/10 hover:border-[#D4AF37]/55"
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close-icon"
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 45, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="msg-icon"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative flex items-center justify-center"
              >
                <MessageSquare className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Main Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chatbot-concierge-window"
            initial={{ opacity: 0, y: 35, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed bottom-24 right-6 w-[400px] h-[580px] max-w-[calc(100vw-32px)] bg-[#050505] border border-white/10 shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#0A0A0A] border-b border-white/10 p-4 shrink-0 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-[#D4AF37]/15 p-2 border border-[#D4AF37]/35 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase text-white tracking-[0.15em] flex items-center gap-1.5">
                    {botTitle}
                    <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse" />
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[8px] tracking-wider text-white/40 uppercase font-mono">{botIntro}</span>
                  </div>
                </div>
              </div>
              <button
                id="chatbot-header-close-btn"
                onClick={() => setIsOpen(false)}
                className="text-white/30 hover:text-[#D4AF37] p-1.5 transition-colors cursor-pointer"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 font-sans text-left bg-gradient-to-b from-[#050505] to-[#0A0A0A] scrollbar-thin scrollbar-thumb-white/5 scrollbar-track-transparent">
              {messages.map((m) => {
                const isBot = m.role === "assistant";
                return (
                  <div
                    key={m.id}
                    className={`flex items-start gap-2.5 max-w-[85%] ${
                      isBot ? "mr-auto" : "ml-auto flex-row-reverse"
                    }`}
                  >
                    {/* Tiny Avatar */}
                    <div
                      className={`w-6 h-6 rounded-none border shrink-0 flex items-center justify-center text-[9px] font-mono font-bold ${
                        isBot
                          ? "bg-black text-[#D4AF37] border-[#D4AF37]/30"
                          : "bg-white/10 text-white border-white/10"
                      }`}
                    >
                      {isBot ? <Bot className="w-3 h-3" /> : <User className="w-3 h-3" />}
                    </div>

                    <div className="space-y-1">
                      {/* Bubble */}
                      <div
                        className={`p-3.5 leading-relaxed text-xs font-light whitespace-pre-wrap ${
                          isBot
                            ? "bg-white/[0.02] border border-white/5 text-white/90"
                            : "bg-[#D4AF37] text-black font-semibold uppercase tracking-wide text-[10px]"
                        }`}
                      >
                        {m.content}
                      </div>
                      {/* Timestamp */}
                      <div
                        className={`text-[8px] font-mono text-white/30 ${
                          isBot ? "text-left" : "text-right"
                        }`}
                      >
                        {m.timestamp}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-start gap-2.5 max-w-[85%] mr-auto">
                  <div className="w-6 h-6 rounded-none bg-black text-[#D4AF37] border border-[#D4AF37]/30 shrink-0 flex items-center justify-center">
                    <Bot className="w-3 h-3" />
                  </div>
                  <div className="bg-white/[0.02] border border-white/5 p-4 flex gap-1.5 items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/75 animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/75 animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/75 animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick action buttons container if not loading */}
            {!isLoading && messages.length <= 2 && (
              <div className="p-3 bg-[#070707] border-t border-white/5 shrink-0 space-y-1.5 text-left">
                <span className="text-[8px] uppercase tracking-wider font-mono text-white/30 block mb-1">
                  {isEs ? "PREGUNTAS COMUNES" : isRu ? "ПОПУЛЯРНЫЕ ВОПРОСЫ" : "SUGGESTED DISPATCHES"}
                </span>
                <div className="flex flex-col gap-1.5">
                  {quickActions.map((act, i) => (
                    <button
                      id={`chat-quick-action-${i}`}
                      key={i}
                      onClick={() => handleSendMessage(act.prompt)}
                      className="text-[9px] uppercase tracking-wider font-extrabold border border-white/10 hover:border-[#D4AF37]/35 text-left bg-black text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black hover:border-transparent px-3 py-2 rounded-none transition-all cursor-pointer truncate"
                    >
                      {act.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input form */}
            <form
              id="chatbot-input-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputVal);
              }}
              className="p-3 bg-[#0A0A0A] border-t border-white/10 shrink-0 flex gap-2"
            >
              <input
                id="chatbot-text-input"
                type="text"
                value={inputVal}
                disabled={isLoading}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={placeholderText}
                className="flex-grow bg-[#050505] border border-white/10 focus:border-[#D4AF37] outline-none text-xs text-white px-3.5 py-2.5 rounded-none placeholder-white/20 disabled:opacity-40"
              />
              <button
                id="chatbot-send-button"
                type="submit"
                disabled={isLoading || !inputVal.trim()}
                className="bg-[#D4AF37] disabled:bg-neutral-800 text-black disabled:text-white/20 px-4 flex items-center justify-center transition-all cursor-pointer rounded-none"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
