/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { Service, Barber } from "../types";
import { BoutiqueProduct } from "../data";

export type Language = "en" | "es" | "ru";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  services: Service[];
  barbers: Barber[];
  products: BoutiqueProduct[];
  testimonials: any[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Top banner & Navbar
    address: "123 Hart St, Los Angeles, CA",
    hours: "Mon - Sat: 9:00 AM - 8:00 PM",
    phone: "(310) 555-0199",
    valet: "VALET PARKING AVAILABLE",
    logoSubtitle: "Bespoke Barbering • LA",
    navHome: "Home",
    navServices: "Services",
    navBarbers: "Our Barbers",
    navConsultant: "AI Style Consultant",
    navBoutique: "Product Boutique",
    navLocation: "Location",
    bookBtn: "Book Experience",
    membersOnly: "Members Only",

    // Hero Section
    exclusiveClub: "Exclusive Salon & Grooming Club",
    heroTitle_1: "THE ART OF",
    heroTitle_2: "GROOMING",
    heroTitle_3: "UNCOMPROMISED.",
    heroDescription: "Experience bespoke artisanal haircuts, premium straight-razor hot lather shaves, and luxury hair restoration in a relaxed, top-tier aesthetic sanctuary on Hart Street. Curated by master barbers for the modern gentleman who demands impeccable craftsmanship.",
    bookCta: "Book Bespoke Experience",
    exploreMenu: "Explore Menu",
    statYears: "Years Mastery",
    statReviews: "1,000+ Reviews",
    statBarbers: "Master Barbers",
    openBadge_open: "OPEN FOR RESERVATIONS",
    openBadge_closed: "CLOSED - CHAT ALIVE",
    overlayLocation: "LOCATION",
    overlayParking: "PARKING",
    overlayValet: "Complementary Valet",

    // Services Section
    servicesSubtitle: "SERVICES MENU",
    servicesTitle: "Bespoke Grooming Rituals",
    servicesDescription: "Every service at Alym Barbershop is rendered as an uncompromising therapeutic ritual. We combine traditional techniques, luxury steaming towels, and premium oils to achieve absolute hair perfection.",
    cat_all: "All Experiences",
    cat_hair: "Precision Cuts & Taper",
    cat_shave: "Straight Shaves & Beards",
    cat_treatment: "Detox Scalp Therapies",
    cat_combo: "Prestige Combos",
    serviceHours: "Min",
    serviceComboType: "ritual combo",
    serviceCraftType: "craft",
    allInclusive: "ALL-INCLUSIVE EXPERIENCE",
    bookServiceBtn: "Book Service",
    styleAdviceTitle: "Need Style Advice?",
    styleAdviceText: "Unsure which ritual matches your facial curves? Try our AI Grooming Assistant below to discover your optimal custom cut.",

    // Barbers Team Section
    teamSubtitle: "THE TEAM DE MAESTROS",
    teamTitle: "Meet Our Master Barbers",
    teamDecoText: "Alym Barbershop represents an association of artisan groomers who have spent decades refining shape dynamics and scalp health methods. We operate as visual engineers, planning each hair silhouette around your neck angles and custom curvatures.",
    spotlightBadge: "Active Session Spotlight",
    prestigeStandard: "The Prestige Standard",
    prestigeQuote: '"Our cuts are constructed with millimeter-precision, keeping growth dynamics in mind. In 3 weeks, your fade will grow out just as symmetrically as day one." — Julian Vance, Stylist Director',
    specialties: "SPECIALTIES",
    satisfaction: "SATISFACTION",

    // Style Consultant Section
    consultantSubtitle: "AI COUTURE DESIGN",
    consultantTitle: "Digital Style Consultant",
    consultantDescription: "Collaborate with our server-side styling intelligence. We analyze your structural contours and hair characteristics to outline a bespoke, premium styling blueprint.",
    loadingSuite: "Master Stylist Consultation Suite",
    loadingCalibrating: "CALIBRATING YOUR RITUAL",
    btnRunAi: "Consult Server Styling AI",
    stepFace: "01 / DIAGNOSE YOUR FACE FRAME",
    stepHair: "02 / CHOOSE YOUR STRAND TEXTURE",
    stepStyle: "03 / DECIDE YOUR STYLE ARCHETYPE",
    stepNotes: "04 / ADDITIONAL NOTES (OPTIONAL)",
    notesPlaceholder: "Describe any cowlicks, balding/receding worries, beard patchiness, or specific reference icons (e.g., Cillian Murphy, David Beckham) we should program in...",
    errCalibration: "Consultation service is temporarily calibrating.",
    errCompiling: "An error occurred compiling consulting details.",
    resultLabel: "AI CONSULTATION COMPILATION",
    resultSubtitle: "Your Bespoke Styling Blueprint",
    btnResetConsultant: "← Run New Alignment",
    resultCutLabel: "RECOMMENDED CLIENT CUT",
    resultBeardLabel: "BEARD DETAILED PROFILE",
    resultTipsLabel: "ARTISANAL TECHNIQUE TIPS",
    resultProductsLabel: "RECOMMENDED BOUTIQUE PAIRINGS",
    nextRec: "NEXT RECOMMENDATION",
    nextRecDesc: "Locks in scheduling automatically preloaded with advice references.",
    btnReserveRecommended: "Schedule Appointment This Style",

    // Boutique Section
    boutiqueSubtitle: "APOTHECARY & ESSENTIALS",
    boutiqueTitle: "Alym Product Boutique",
    boutiqueDescription: "Maintain the bespoke salon look from home. Our premium clays, organic beard oils, and calm mist splash tonics are infused with natural bentonites and real wood oud formulations.",
    bagBtn: "Boutique Bag",
    cat_all_prod: "All Craft Grooming",
    cat_pomade: "Matte Pomades & Clays",
    cat_oil: "Beard Oils & Hydrators",
    cat_skincare: "Splash Tonics & Aftershaves",
    cat_accessory: "Traditional Accessories",
    addToBag: "Add to Bag",
    bagTitle: "Boutique Bag",
    closeBag: "Close [x]",
    orderRegistered: "Order Registered",
    orderDesc: "Your items have been safely boxed at Hart Street. Claim your product bundle using code:",
    pickupNotice: "Hart Street pickup on next visit.",
    each: "each",
    noItemsBag: "No Items selected yet",
    subtotal: "Products Subtotal",
    pickupApothecary: "HART STREET REVERVATION APOTHECARY",
    pickupApothecaryDesc: "Products will be hand-boxed and saved securely for collection after your next booked haircut.",
    lockOrderBtn: "Lock Order & Pickup At Shop",

    // Location Section
    locationSubtitle: "LOS ANGELES HEADQUARTERS",
    locationTitle: "Establishment Location",
    addressLabel: "Our Address",
    hoursLabel: "Bespoke Hours",
    addressSubnote: "Located at the corner of Hart St. Secure parking at front.",
    mapCoorsLabel: "COORD: 34.1974° N, 118.3790° W",
    mapHubBtn: "Hart St. Salon Hub",
    patronSubtitle: "PATRON APPRAISALS",
    patronTitle: "Verified Patron Testimonials",
    patronDesc: "Read transparent experiences left by Beverly Hills locals, or submit your own review of our grooming services.",
    searchPlaceholder: "Search reviews (e.g. 'shave', 'Sophia')...",
    starsLabel: "STARS:",
    allStars: "All Stars",
    oneDayAgo: "1 day ago",
    twoDaysAgo: "2 days ago",
    oneWeekAgo: "1 week ago",
    threeWeeksAgo: "3 weeks ago",
    justNow: "Just now",
    noFeedback: "No feedback matches details",
    leaveAppraisal: "Leave Your Appraisal",
    appraisalSuccess: "Thank you! Your feedback has been logged securely for salon refinement.",
    yourNameLab: "Your Name",
    yourNamePlaceholder: "Gregory P.",
    satisfactionLab: "Satisfaction",
    outstanding: "5 Stars (Outstanding)",
    veryGood: "4 Stars (Very Good)",
    satisfactory: "3 Stars (Satisfactory)",
    candidTestimonyLab: "Candid Testimony",
    candidTestimonyPlaceholder: "We honor candid remarks. Sharing detail of the hot shave towels, style direction accuracy, or overall coffee comfort is appreciated...",
    submitTestimonyBtn: "Submit Testimony",

    // Booking Wizard Form Steps
    wizardNext: "Next Step",
    wizardBack: "Back",
    matchServiceTitle: "Match Your Service",
    chooseBarberTitle: "Select Master Barber",
    pickScheduleTitle: "Pick Schedule",
    profileTitle: "Personal Profile",
    changeService: "Change service",
    changeBarber: "Change Barber",
    changeDate: "Change date",
    availHoursHeader: "AVAILABLE HOURS (PACIFIC STANDARD TIME)",
    popularSlot: "Popular Slot",
    formNameLabel: "GENTLEMAN CLIENT NAME",
    formPhoneLabel: "CONTACT TELEPHONE NUMBER",
    formEmailLabel: "SECURE ELECTRONIC MAIL",
    formNotesLabel: "CUSTOM REFINEMENTS & DISCLOSURES",
    formNotesPlaceholder: "Specify allergy notes, premium coffee preference, or tailored razor lines...",
    confirmGroomingBtn: "Confirm Experience Placement",
    bespokeLocked: "Bespoke Experience Locked",
    ticketAdvice: "We look forward to curating your perfect look. Present this personalized boarding voucher on arrival.",
    boardingVoucherSubtitle: "ALYM BARBERSHOP",
    boardingVoucherCity: "BEVERLY HILLS, LOS ANGELES",
    boardingVoucherCode: "VOUCHER CODE",
    boardClient: "GENTLEMAN CLIENT",
    boardMaster: "MASTER CRAFTSMAN",
    boardDate: "DATE SCHEDULE",
    boardTime: "SESSION TIME",
    copyCodeBtn: "Copy Experience Code",
    codeCopiedMsg: "Code Copied!",
    cancelBtn: "Cancel Grooming Appointment",
    inactiveBarber: "Any Master Esthetician",

    // Footer & Miscellaneous
    footerTagline: "LA'S OPTIMAL GROOMING SANCTUARY",
    footerAbout: "Constructed upon structural precision and authentic heritage techniques, Alym Barbershop represents Beverly Hills' preeminent hair and beard salon. We honor the timeless ritual of grooming.",
    footerDispatches: "ALYM DISPATCHES",
    footerDispatchesDesc: "Subscribe to unlock quarterly grooming guides, style releases, and special members-only booking previews.",
    dispatchJoined: "You have been locked into our dispatch registry.",
    joinDispatchBtn: "Join Dispatch",
    allRights: "ALYM BARBERSHOP INC. ALL RIGHTS RESERVED.",
    privacyProcedures: "PRIVACY PROCEDURES",
    clubTerms: "CLUB TERMS"
  },
  es: {
    // Top banner & Navbar
    address: "123 Hart St, Los Ángeles, CA",
    hours: "Lun - Sáb: 9:00 AM - 8:00 PM",
    phone: "(310) 555-0199",
    valet: "ESTACIONAMIENTO CON VALET DISPONIBLE",
    logoSubtitle: "Barbería a Medida • LA",
    navHome: "Inicio",
    navServices: "Servicios",
    navBarbers: "Barberos",
    navConsultant: "Asistente AI",
    navBoutique: "Butaca de Productos",
    navLocation: "Ubicación",
    bookBtn: "Reservar Experiencia",
    membersOnly: "Solo Miembros",

    // Hero Section
    exclusiveClub: "Club Exclusivo de Arreglo y Salón",
    heroTitle_1: "EL ARTE DEL",
    heroTitle_2: "ARREGLO",
    heroTitle_3: "SIN COMPROMISOS.",
    heroDescription: "Disfrute de cortes de cabello artesanales, afeitados tradicionales con espuma caliente y restauración capilar de lujo en un santuario estético relajado en Hart Street. Curado por maestros barberos para el caballero moderno que exige una artesanía impecable.",
    bookCta: "Reservar Experiencia Exclusiva",
    exploreMenu: "Explorar Menú",
    statYears: "Años de Maestría",
    statReviews: "1,000+ Reseñas",
    statBarbers: "Maestros Barberos",
    openBadge_open: "ABIERTO PARA RESERVAS",
    openBadge_closed: "CERRADO - CHAT ACTIVO",
    overlayLocation: "UBICACIÓN",
    overlayParking: "PARQUEO",
    overlayValet: "Valet Parking Gratis",

    // Services Section
    servicesSubtitle: "MENÚ DE SERVICIOS",
    servicesTitle: "Rituales de Aseo Exclusivos",
    servicesDescription: "Cada servicio en Alym Barbershop se ofrece como un ritual terapéutico inquebrantable. Combinamos técnicas tradicionales, lujosas toallas de vapor y aceites premium para lograr la perfección capilar.",
    cat_all: "Todos los Rituales",
    cat_hair: "Corte de Precisión y Taper",
    cat_shave: "Afeitado Clásico y Barba",
    cat_treatment: "Terapia Capilar Detox",
    cat_combo: "Combos de Prestigio",
    serviceHours: "Min",
    serviceComboType: "combo ritual",
    serviceCraftType: "arte",
    allInclusive: "EXPERIENCIA TODO INCLUIDO",
    bookServiceBtn: "Reservar Ritual",
    styleAdviceTitle: "¿Necesita un Consejo de Estilo?",
    styleAdviceText: "¿No está seguro de qué ritual combina con la forma de su rostro? Pruebe nuestro Asistente de Estilo AI a continuación para descubrir su corte ideal.",

    // Barbers Team Section
    teamSubtitle: "EL EQUIPO DE MAESTROS",
    teamTitle: "Conozca a Nuestros Maestros",
    teamDecoText: "Alym Barbershop representa una asociación de estilistas artesanos con décadas refinando la dinámica de forma y los métodos de salud capilar. Operamos como ingenieros visuales, planificando la silueta de cada corte según las líneas de su cuello.",
    spotlightBadge: "Sesión Activa en Destacado",
    prestigeStandard: "El Estándar de Prestigio",
    prestigeQuote: '"Nuestros cortes se construyen con precisión milimétrica, teniendo en cuenta la dinámica del crecimiento. En 3 semanas, su degradado crecerá de forma perfectamente simétrica." — Julian Vance, Director',
    specialties: "ESPECIALIDADES",
    satisfaction: "SATISFACCIÓN",

    // Style Consultant Section
    consultantSubtitle: "DISEÑO DE ALTA COSTURA CON AI",
    consultantTitle: "Consultor de Estilo Digital",
    consultantDescription: "Colabore con nuestra inteligencia de estilo basada en servidor. Analizamos sus proporciones estructurales para definir un plan de peinado y barba exclusivo.",
    loadingSuite: "Suite de Consulta de Estilo AI",
    loadingCalibrating: "CALIBRANDO SU RITUAL",
    btnRunAi: "Consultar IA del Servidor",
    stepFace: "01 / DIAGNOSTIQUE SU ESTRUCTURA FACIAL",
    stepHair: "02 / SELECCIONE SU TEXTURA DE CABELLO",
    stepStyle: "03 / DECIDA SU ARQUETIPO DE ESTILO",
    stepNotes: "04 / NOTAS ADICIONALES (OPCIONAL)",
    notesPlaceholder: "Describa remolinos de cabello, líneas de calvicie, parches en la barba o referencias físicas...",
    errCalibration: "El servicio de IA de estilo está calculando brevemente.",
    errCompiling: "Ocurrió un error al compilar los detalles del consultor.",
    resultLabel: "COMPILACIÓN DE CONSULTA AI",
    resultSubtitle: "Su Diseño de Peinado Personalizado",
    btnResetConsultant: "← Iniciar Nuevo Diagnóstico",
    resultCutLabel: "CORTE DE CABELLO RECOMENDADO",
    resultBeardLabel: "PERFILADO DETALLADO DE BARBA",
    resultTipsLabel: "CONSEJOS DE MAESTRÍA ARTESANAL",
    resultProductsLabel: "PRODUCTOS RECOMENDADOS DE NUESTRA BOUTIQUE",
    nextRec: "SIGUIENTE SUGERENCIA",
    nextRecDesc: "Bloquee su horario reservado automáticamente con la referencia sugerida precargada.",
    btnReserveRecommended: "Reservar Cita con este Estilo",

    // Boutique Section
    boutiqueSubtitle: "APOTECARIO Y ESENCIALES",
    boutiqueTitle: "Boutique Alym Barbershop",
    boutiqueDescription: "Mantenga en casa el aspecto del salón personalizado. Nuestras arcillas premium, aceites orgánicos para barba y tónicos refrescantes están enriquecidos con bentonita mineral y oud de madera pura.",
    bagBtn: "Bolsa de Compra",
    cat_all_prod: "Todo el Cuidado",
    cat_pomade: "Pomadas Mate y Arcillas",
    cat_oil: "Aceites e Hidratantes",
    cat_skincare: "Splash Tonics y Aftershaves",
    cat_accessory: "Accesorios Tradicionales",
    addToBag: "Añadir a la Bolsa",
    bagTitle: "Bolsa de Compra",
    closeBag: "Cerrar [x]",
    orderRegistered: "Pedido Confirmado",
    orderDesc: "Sus productos han sido empacados a mano en Hart Street. Reclame su pedido con el siguiente código:",
    pickupNotice: "Recogida en tienda en su próxima cita.",
    each: "c/u",
    noItemsBag: "El carrito está actualmente vacío",
    subtotal: "Subtotal de Productos",
    pickupApothecary: "BOTICA DE RESERVACIÓN DE HART STREET",
    pickupApothecaryDesc: "Los productos se guardarán de forma segura en cajones artesanales para su recogida el día de su cita de corte.",
    lockOrderBtn: "Reservar Bolsa y Recoger en Tienda",

    // Location Section
    locationSubtitle: "SEDE CENTRAL EN LOS ÁNGELES",
    locationTitle: "Ubicación del Establecimiento",
    addressLabel: "Dirección",
    hoursLabel: "Horas Exclusivas",
    addressSubnote: "Ubicado en la esquina de Hart St. Estacionamiento seguro al frente.",
    mapCoorsLabel: "COORD: 34.1974° N, 118.3790° O",
    mapHubBtn: "Salón Hart St.",
    patronSubtitle: "VALORACIONES DE NUESTROS CLIENTES",
    patronTitle: "Testimonios Verificados del Club",
    patronDesc: "Lea opiniones detalladas de los caballeros locales de Beverly Hills, o deje su propio testimonio de nuestro salón.",
    searchPlaceholder: "Buscar reseñas (ej. 'afeitar', 'limpio')...",
    starsLabel: "ESTRELLAS:",
    allStars: "Todas las Estrellas",
    oneDayAgo: "hace 1 día",
    twoDaysAgo: "hace 2 días",
    oneWeekAgo: "hace 1 semana",
    threeWeeksAgo: "hace 3 semanas",
    justNow: "Justo ahora",
    noFeedback: "Sin reseñas registradas que coincidan",
    leaveAppraisal: "Dejar su Opinión",
    appraisalSuccess: "¡Gracias! Su testimonio ha sido guardado de forma segura en el registro nacional.",
    yourNameLab: "Su Nombre",
    yourNamePlaceholder: "Gregory P.",
    satisfactionLab: "Satisfacción",
    outstanding: "5 Estrellas (Magnífico)",
    veryGood: "4 Estrellas (Muy Bueno)",
    satisfactory: "3 Estrellas (Satisfactorio)",
    candidTestimonyLab: "Testimonio Candidato",
    candidTestimonyPlaceholder: "Agradecemos profundamente su honestidad. Su testimonio sobre las toallas a vapor, la precisión del corte o la comodidad nos ayuda...",
    submitTestimonyBtn: "Enviar Testimonio",

    // Booking Wizard Form Steps
    wizardNext: "Siguiente",
    wizardBack: "Atrás",
    matchServiceTitle: "Seleccione Servicio",
    chooseBarberTitle: "Elija Maestro Barbero",
    pickScheduleTitle: "Seleccione Horario",
    profileTitle: "Perfil de Cliente",
    changeService: "Cambiar servicio",
    changeBarber: "Cambiar Barbero",
    changeDate: "Cambiar fecha",
    availHoursHeader: "HORARIO DISPONIBLE (HORA DE LOS ÁNGELES)",
    popularSlot: "Espacio Popular",
    formNameLabel: "NOMBRE DEL CABALLERO CLIENTE",
    formPhoneLabel: "TELÉFONO DE CONTACTO DIRECTO",
    formEmailLabel: "CORREO ELECTRÓNICO ELECTRÓNICO",
    formNotesLabel: "REQUERIMIENTOS Y NOTAS INDIVIDUALES",
    formNotesPlaceholder: "Especifique alergias, preferencia de café expresso, o directrices específicas de afeitado...",
    confirmGroomingBtn: "Confirmar Reserva Bespoke",
    bespokeLocked: "Experiencia Reservada",
    ticketAdvice: "Esperamos curar su look ideal. Presente este pase personalizado al llegar en la recepción.",
    boardingVoucherSubtitle: "ALYM BARBERSHOP",
    boardingVoucherCity: "BEVERLY HILLS, LOS ÁNGELES",
    boardingVoucherCode: "CÓDIGO DE RESERVA",
    boardClient: "CABALLERO CLIENTE",
    boardMaster: "MAESTRO BARBERO",
    boardDate: "FECHA AGENDADA",
    boardTime: "HORA DEL SEANSO",
    copyCodeBtn: "Copiar Código de Pase",
    codeCopiedMsg: "¡Copiado con Éxito!",
    cancelBtn: "Cancelar Reserva de Servicio",
    inactiveBarber: "Cualquier Maestro Disponible",

    // Footer & Miscellaneous
    footerTagline: "EL SANCTUARIO DE ASEO SUPREMO DE LA",
    footerAbout: "Establecida sobre el rigor geométrico y métodos artesanales auténticos, Alym Barbershop representa la peluquería más distinguida de Beverly Hills. Honramos el antiguo ritual del arreglo del caballero.",
    footerDispatches: "BOLETINES ALYM",
    footerDispatchesDesc: "Suscríbase para acceder a recomendaciones de estilo trimestrales y accesos previos a reservas exclusivas.",
    dispatchJoined: "Su correo ha sido encriptado en nuestra libreta de correspondencia.",
    joinDispatchBtn: "Suscribirse",
    allRights: "ALYM BARBERSHOP INC. TODOS LOS DERECHOS RESERVADOS.",
    privacyProcedures: "PROCEDIMIENTOS DE PRIVACIDAD",
    clubTerms: "TÉRMINOS DEL CLUB"
  },
  ru: {
    // Top banner & Navbar
    address: "123 Hart St, Лос-Анджелес, CA",
    hours: "Пн - Сб: 9:00 - 20:00",
    phone: "(310) 555-0199",
    valet: "ДОСТУПНА БЕСПЛАТНАЯ ПАРКОВКА",
    logoSubtitle: "Индивидуальный Уход • Беверли-Хиллз",
    navHome: "Главная",
    navServices: "Услуги",
    navBarbers: "Мастера",
    navConsultant: "AI Консультант",
    navBoutique: "Бутик",
    navLocation: "Локация",
    bookBtn: "Записаться на Сеанс",
    membersOnly: "Закрытый Клуб",

    // Hero Section
    exclusiveClub: "Эксклюзивный Салон-Клуб Мужского Стиля",
    heroTitle_1: "ИСКУССТВО",
    heroTitle_2: "МУЖСКОГО УХОДА",
    heroTitle_3: "КЛАССА ЛЮКС.",
    heroDescription: "Почувствуйте исключительный подход ко стрижкам, традиционному бритью опасной бритвой с густой пеной и уходу за волосами в престижном эстетическом салоне на Харт-Стрит. Создано признанными мастерами для джентльменов, ценящих бескомпромиссные традиции.",
    bookCta: "Зарезервировать Визит",
    exploreMenu: "Меню Услуг",
    statYears: "Лет Опыта",
    statReviews: "1,000+ Отзывов",
    statBarbers: "Мастеров в Клубе",
    openBadge_open: "ОТКРЫТО ДЛЯ ЗАПИСИ",
    openBadge_closed: "ЗАКРЫТО - ОНЛАЙН",
    overlayLocation: "ЛОКАЦИЯ",
    overlayParking: "ПАРКОВКА",
    overlayValet: "Бесплатный Валет",

    // Services Section
    servicesSubtitle: "МЕНЮ УСЛУГ",
    servicesTitle: "Уникальные Мужские Ритуалы",
    servicesDescription: "Каждая процедура в Alym Barbershop — это изысканный терапевтический ритуал. Мы сочетаем фундаментальную геометрию, терапию горячим паром и королевские эфирные масла.",
    cat_all: "Все Услуги",
    cat_hair: "Индивидуальные Стрижки",
    cat_shave: "Бритье и Моделирование",
    cat_treatment: "Оздоровление Кожи Головы",
    cat_combo: "Премиум Комплексы",
    serviceHours: "мин",
    serviceComboType: "комплексный ритуал",
    serviceCraftType: "мастерство",
    allInclusive: "КОМПЛЕКС КЛАССА ПРЕСТИЖ",
    bookServiceBtn: "Выбрать Ритуал",
    styleAdviceTitle: "Нужен Совет Стилиста?",
    styleAdviceText: "Сомневаетесь, какая стрижка подойдет вашей форме лица? Воспользуйтесь искусственным интеллектом ниже для разработки персонального силуэта.",

    // Barbers Team Section
    teamSubtitle: "КОЛЛЕГИЯ МАСТЕРОВ",
    teamTitle: "Наши Мастера-Артизаны",
    teamDecoText: "Alym Barbershop — это союз профессионалов, посвятивших десятилетия изучению композиции и здоровья волос. Мы работаем как визуальные инженеры, проектирующие стрижку вокруг естественной посадки вашей головы.",
    spotlightBadge: "Под Объективом",
    prestigeStandard: "Высший Стандарт Качества",
    prestigeQuote: '"Мы выполняем стрижку с микронной точностью, рассчитывая динамику роста волос. Через 2-3 недели силуэт вашей прически будет выглядеть так же безупречно, как в первый день." — Джулиан Вэнс, Шеф-Стилист',
    specialties: "СПЕЦИАЛИЗАЦИЯ",
    satisfaction: "РЕЙТИНГ",

    // Style Consultant Section
    consultantSubtitle: "AI СИСТЕМА ПРОЕКТИРОВАНИЯ",
    consultantTitle: "ИИ-Консультант по Стилю",
    consultantDescription: "Разработайте идеальную форму прически вместе со специальной интеллектуальной системой. Мы проанализируем ваши контуры и текстуру волос для создания премиум-плана.",
    loadingSuite: "Лаборатория Персонального Стиля AI",
    loadingCalibrating: "КАЛИБРОВКА ЛЮКС-РИТУАЛА",
    btnRunAi: "Консультироваться с AI-Стилистом",
    stepFace: "01 / ОЦЕНКА ФОРМЫ ЛИЦА",
    stepHair: "02 / ВЫБОР СТРУКТУРЫ ВОЛОС",
    stepStyle: "03 / АРХЕТИП И ПРЕДПОЧТЕНИЯ",
    stepNotes: "04 / ДОПОЛНИТЕЛЬНЫЕ ДЕТАЛИ (ОПЦИОНАЛЬНО)",
    notesPlaceholder: "Напишите об особенностях роста (например, вихры), склонности к поредению, особенностях усов или укажите кумиров стиля...",
    errCalibration: "Сервер стилистики сейчас обрабатывает запросы других гостей.",
    errCompiling: "Произошла ошибка при компиляции результатов диагностики волос.",
    resultLabel: "АНАЛИЗ AI И РЕКОМЕНДАЦИЯ",
    resultSubtitle: "Ваша Персональная Стрижка и Уход",
    btnResetConsultant: "← Провести Новую Оценку",
    resultCutLabel: "РАЗРАБОТАННАЯ РЕКОМЕНДАЦИЯ СТРИЖКИ",
    resultBeardLabel: "РЕДАКЦИЯ ФОРМЫ БОРОДЫ И УСОВ",
    resultTipsLabel: "РЕКОМЕНДУЕМЫЕ МЕТОДИКИ ОТ ШЕФА В КЛУБЕ",
    resultProductsLabel: "РЕКОМЕНДУЕМАЯ КОСМЕТИКА ИЗ НАШЕГО БУТИКА",
    nextRec: "ДАЛЬНЕЙШИЙ ШАГ",
    nextRecDesc: "Автоматически забронировать сеанс с сохранением всех выданных рекомендаций в карту джентльмена.",
    btnReserveRecommended: "Записаться с Этим Стилем",

    // Boutique Section
    boutiqueSubtitle: "АПТЕКАРЬ И ПРЕПАРАТЫ",
    boutiqueTitle: "Редкие Эссенции и Бутик",
    boutiqueDescription: "Поддерживайте лоск в домашних условиях. Наша премиальная органическая косметика, натуральные масла и успокаивающие лосьоны созданы на основе благородных древесных экстрактов.",
    bagBtn: "Саквояж с Покупками",
    cat_all_prod: "Весь Бутик",
    cat_pomade: "Матовые Помады и Глины",
    cat_oil: "Масла для Бороды",
    cat_skincare: "Тонизирующие Лосьоны",
    cat_accessory: "Мануфактурные Аксессуары",
    addToBag: "В Саквояж",
    bagTitle: "Ваш Саквояж с Покупками",
    closeBag: "Закрыть [x]",
    orderRegistered: "Заказ Конфирмован",
    orderDesc: "Ваш набор косметики бережно упакован вручную на Харт-Стрит. Для получения назовите этот шифр у хостес:",
    pickupNotice: "Вы заберете заказ в гостиной в день визита.",
    each: "за шт",
    noItemsBag: "Ваш саквояж пока пуст",
    subtotal: "Сумма Покупок",
    pickupApothecary: "АПТЕКАРСКИЙ ЗАКАЗ НА КУПЕ",
    pickupApothecaryDesc: "Все средства будут бережно обернуты в пергамент и отложены в ваш именной сундучок до вашего визита на стрижку.",
    lockOrderBtn: "Зарезервировать и Забрать в Салоне",

    // Location Section
    locationSubtitle: "ШТАБ-КВАРТИРА В БЕВЕРЛИ-ХИЛЛЗ",
    locationTitle: "Локация Дома Стиля",
    addressLabel: "Адрес",
    hoursLabel: "Часы Визитов",
    addressSubnote: "На углу Харт-Стрит. Охраняемая парковка прямо у дверей.",
    mapCoorsLabel: "КООРДИНАТЫ: 34.1974° СШ, 118.3790° ЗД",
    mapHubBtn: "Салон Харт-Стрит",
    patronSubtitle: "ОТЗЫВЫ ПАТРОНОВ",
    patronTitle: "Проверенные Рекомендации Гостей",
    patronDesc: "Реальные отзывы джентльменов из Беверли-Хиллз. Поделитесь собственной оценкой мастерства наших стилистов.",
    searchPlaceholder: "Найти в отзывах (например, 'бритье', 'Джулиан')...",
    starsLabel: "ОЦЕНКА:",
    allStars: "Все Оценки",
    oneDayAgo: "1 день назад",
    twoDaysAgo: "2 дня назад",
    oneWeekAgo: "1 неделю назад",
    threeWeeksAgo: "3 недели назад",
    justNow: "Только что",
    noFeedback: "К сожалению, похожих свидетельств пока нет",
    leaveAppraisal: "Оставить Свой Отзыв",
    appraisalSuccess: "Благодарим! Отзыв внесен в книгу почетных гостей Alym Barbershop.",
    yourNameLab: "Ваше Имя",
    yourNamePlaceholder: "Григорий П.",
    satisfactionLab: "Удовлетворенность",
    outstanding: "5 Звезд (Потрясающе)",
    veryGood: "4 Звезды (Очень Хорошо)",
    satisfactory: "3 Звезды (Удовлетворительно)",
    candidTestimonyLab: "Ваше Свидетельство",
    candidTestimonyPlaceholder: "Будем рады честному рассказу о теплом компрессе полотенец, точности моделирования бороды или комфорте во время чашечки эспрессо...",
    submitTestimonyBtn: "Внести в Книгу Клуба",

    // Booking Wizard Form Steps
    wizardNext: "Далее",
    wizardBack: "Назад",
    matchServiceTitle: "Выберите Ритуал u Уход",
    chooseBarberTitle: "Выберите Своего Мастера",
    pickScheduleTitle: "Время Сеанса",
    profileTitle: "Данные Джентльмена",
    changeService: "Изменить услугу",
    changeBarber: "Изменить мастера",
    changeDate: "Изменить день",
    availHoursHeader: "ДОСТУПНОЕ ВРЕМЯ (ЛОКАЛЬНОЕ ВРЕМЯ САЛОНА)",
    popularSlot: "Популярный Сеанс",
    formNameLabel: "ИМЯ ИЛИ ПСЕВДОНИМ ГОСТЯ",
    formPhoneLabel: "ЛИЧНЫЙ НОМЕР ТЕЛЕФОНА",
    formEmailLabel: "ЭЛЕКТРОННАЯ ПОЧТА ДЛЯ ТАЛОНА",
    formNotesLabel: "ИНДИВИДУАЛЬНЫЕ КОРРЕКТИВЫ",
    formNotesPlaceholder: "Аллергены, непереносимость косметики, предпочтение напитков (espresso/whiskey/чай)...",
    confirmGroomingBtn: "Зарегистрировать Запись",
    bespokeLocked: "Визит Зафиксирован",
    ticketAdvice: "Мы подготовим все эссенции к вашему возвращению. Пожалуйста, сохраните этот бортовой талон.",
    boardingVoucherSubtitle: "ALYM BARBERSHOP",
    boardingVoucherCity: "BEVERLY HILLS, LOS ANGELES",
    boardingVoucherCode: "ШИФР ВИЗИТА",
    boardClient: "ГОСТЬ САЛОНА",
    boardMaster: "МАСТЕР УХОДА",
    boardDate: "ДАТА СЕАНСА",
    boardTime: "ВРЕМЯ НА ОРБИТЕ",
    copyCodeBtn: "Скопировать Код Талона",
    codeCopiedMsg: "Успешно Скопировано!",
    cancelBtn: "Аннулировать Запись в Клубе",
    inactiveBarber: "Любой Свободный Стилист",

    // Footer & Miscellaneous
    footerTagline: "ГЛАВНАЯ ГРУМИНГ-ОБИТЕЛЬ ЛОС-АНДЖЕЛЕСА",
    footerAbout: "Возведенная на строгой симметрии, Alym Barbershop представляет собой выдающееся заведение для ухода за волосами и бородой в Беверли-Хиллз. Мы чтим непреходящий обряд истинного бритья.",
    footerDispatches: "ДЕПЕШИ ALYM",
    footerDispatchesDesc: "Подпишитесь, чтобы получать сезонные альманахи ухода и ранний доступ к открытию закрытых дней бронирования.",
    dispatchJoined: "Ваш адрес внесен в конфиденциальный реестр сообщества.",
    joinDispatchBtn: "Вступить в Клуб Рассылок",
    allRights: "ALYM BARBERSHOP INC. ВСЕ ПРАВА ЗАЩИЩЕНЫ.",
    privacyProcedures: "КОНФИДЕНЦИАЛЬНОСТЬ КЛУБА",
    clubTerms: "ПРАВИЛА И УСТАВ"
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("mdc_lang");
    if (saved === "es" || saved === "ru") return saved as Language;
    return "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("mdc_lang", lang);
  };

  const t = (key: string): string => {
    return TRANSLATIONS[language]?.[key] || TRANSLATIONS.en?.[key] || key;
  };

  // Dynamically translate array items
  const services: Service[] = [
    {
      id: "sig-cut",
      name: language === "es" ? "El Corte Distintivo" : language === "ru" ? "Фирменная Стрижка" : "The Signature Cut",
      duration: 45,
      price: 85,
      category: "hair",
      description: language === "es" ? "Corte de precisión clásico personalizado, toalla caliente revitalizante, masaje capilar, peinado con pomada exclusiva y afeitado de cuello." : language === "ru" ? "Индивидуальная премиум-стрижка, обновляющее горячее полотенце, массаж головы, укладка фирменной помадой и бритье шеи." : "Tailored luxury precision cut, revitalizing hot towel, scalp massage, custom pomade styling and neck-shave clean-up."
    },
    {
      id: "royal-shave",
      name: language === "es" ? "El Afeitado Real a Navaja" : language === "ru" ? "Королевское Бритье Опасной Бритвой" : "The Royal Straight-Razor Shave",
      duration: 60,
      price: 95,
      category: "shave",
      description: language === "es" ? "Aceites esenciales previos al afeitado, espuma espesa, toallas calientes dobles, hidratación profunda, afeitado a navaja, masaje facial y tónico helado." : language === "ru" ? "Эфирные масла перед бритьем, густая пена, двойное горячее полотенце, глубокое увлажнение кожи, бритье опасной бритвой, массаж лица и ледяной тоник." : "Pre-shave essential oils, thick lather, double hot towels, absolute skin hydration, straight-razor shave, face massage, and ice tonic."
    },
    {
      id: "exec-treatment",
      name: language === "es" ? "La Experiencia Ejecutiva" : language === "ru" ? "Представительский Ритуал" : "The Executive Experience",
      duration: 105,
      price: 165,
      category: "combo",
      description: language === "es" ? "El ritual de aseo completo. Combina el Corte Distintivo y el Afeitado Real a Navaja con un facial de vapor de aromaterapia y mascarilla de piel activa." : language === "ru" ? "Полный премиальный уход. Объединяет Фирменную стрижку и Королевское бритье опасной бритвой с паровым уходом для лица на основе ароматерапии и активной очищающей маской." : "The complete grooming ritual. Combined Signature Cut and Royal Straight-Razor Shave paired with an aromatherapy steam facial and active skin mask."
    },
    {
      id: "beard-detail",
      name: language === "es" ? "El Perfilado de Barba Artesanal" : language === "ru" ? "Артизанское Моделирование Бороды" : "The Artisan Beard Detailing",
      duration: 30,
      price: 55,
      category: "shave",
      description: language === "es" ? "Perfilado con navaja de precisión, arquitectura volumétrica de la barba, tratamiento hidratante con aceite de barba premium, terminado con terapia de toallas calientes." : language === "ru" ? "Точное оформление контуров бритвой, архитектура объема бороды, увлажняющий уход с премиальным маслом, завершающийся терапией горячим полотенцем." : "Precision razor-lining, volumetric shape architecture, premium beard oil moisturizing treatment, finished with hot towel therapy."
    },
    {
      id: "scalp-therapy",
      name: language === "es" ? "Terapia Capilar Imperial con Carbón" : language === "ru" ? "Императорская Угольная Терапия Кожи Головы" : "Imperial Charcoal Scalp Therapy",
      duration: 30,
      price: 60,
      category: "treatment",
      description: language === "es" ? "Exfoliante activo purificante con carbón activado, terapia de vapor caliente, masaje profundo con aceites esenciales y fórmula acondicionadora para fortalecer las raíces." : language === "ru" ? "Активный детокс-скраб с углем, интенсивный горячий пар, глубокий массаж с эфирными маслами и кондиционирующий состав для укрепления корней." : "Active detoxifying charcoal scrub, intense hot steam therapy, deep custom essential oil massage, and conditioning formulation to fortify roots."
    },
    {
      id: "classic-trim",
      name: language === "es" ? "El Degradado Estándar y Peinado" : language === "ru" ? "Классический Тейпер и Укладка" : "The Standard Taper & Styling",
      duration: 30,
      price: 65,
      category: "hair",
      description: language === "es" ? "Un arreglo rápido pero sin comprometer la calidad. Limpieza lateral, degradado, lavado de cabello y peinado básico con pomada." : language === "ru" ? "Быстрый, но бескомпромиссный уход. Стрижка по бокам, тейпер-фейд, мытье головы и простая укладка помадой." : "A fast yet uncompromising groom. Side cleanup, taper, hair washing and basic pomade styling."
    }
  ];

  const barbers: Barber[] = [
    {
      id: "julian-v",
      name: "Julian Vance",
      avatar: "JV",
      rating: 4.9,
      reviewsCount: 342,
      role: language === "es" ? "Maestro Barbero y Director" : language === "ru" ? "Директор по Стилю и Старший Барбер" : "Master Barber & Stylist Director",
      bio: language === "es" ? "Con más de 12 años de experiencia en arreglo personalizado en Milán y Beverly Hills, Julian se especializa en cortes clásicos de mitad de siglo de alta estructura y perfilado de precisión." : language === "ru" ? "Более 12 лет опыта индивидуального мужского ухода в Милане и Беверли-Хиллз. Джулиан специализируется на классических структурных стрижках середины века и точном оформлении бороды бритвой." : "With over 12 years of bespoke grooming experience in Milan and Beverly Hills, Julian specializes in classic, high-structure mid-century cuts and precision razor linework.",
      specialty: language === "es" ? ["Tupés Ejecutivos", "Afeitados a Navaja", "Maestría en Tijera"] : language === "ru" ? ["Представительский Помпадур", "Бритье Опасной Бритвой", "Мастерство Ножниц"] : ["Executive Pompadours", "Straight-Razor Hot Shaves", "Scissor Mastery"]
    },
    {
      id: "sophia-c",
      name: "Sophia Chen",
      avatar: "SC",
      rating: 5.0,
      reviewsCount: 289,
      role: language === "es" ? "Estilista Senior Artesanal" : language === "ru" ? "Старший Артизан-Стилист" : "Senior Artisanal Groomer",
      bio: language === "es" ? "Formada en Londres y reconocida en los círculos artísticos de Los Ángeles, Sophia fusiona degradados modernos centrados en la textura con un perfilado limpio y minimalista." : language === "ru" ? "Обучалась в Лондоне, признана в артистических кругах Лос-Анджелеса. София сочетает современные текстурные фейды с лаконичным минималистичным оформлением бороды." : "Educated in London and renowned in LA's artistic circles, Sophia merges modern texture-centric fades with clean minimalist beard shaping to design perfect modern silhouettes.",
      specialty: language === "es" ? ["Fades Modernos", "Esculpido de Barba", "Cortes Texturizados"] : language === "ru" ? ["Современный Скин-Фейд", "Скульптурирование Бороды", "Текстурный Кроп"] : ["Modern Skin Fades", "Beard Sculpting", "Textured Crop Cuts"]
    },
    {
      id: "marcus-k",
      name: "Marcus King",
      avatar: "MK",
      rating: 4.8,
      reviewsCount: 418,
      role: language === "es" ? "Barbero Clásico Senior" : language === "ru" ? "Старший Классический Барбер" : "Senior Classic Barber",
      bio: language === "es" ? "Marcus ha esculpido cabello y barba para clientes de alto perfil desde Nueva York hasta Los Ángeles durante una década. Aporta un enfoque profundo en salud capilar y afeitados faciales terapéuticos." : language === "ru" ? "Маркус укладывает волосы и бороды высокопоставленным клиентам от Нью-Йорка до Лос-Анджелеса уже более десяти лет. Уделяет особое внимание здоровью кожи головы, ретро-тейперам и терапевтическому бритью лица." : "Marcus has sculpted hair and beards for high-profile clients from NY to LA for a decade. He brings a deep focus to scalp health, retro tapers, and therapeutic face shaving.",
      specialty: language === "es" ? ["Slick-backs Clásicos", "Salud Capilar", "Arquitectura de Barba Densa"] : language === "ru" ? ["Классический Слик-Бэк", "Терапия Кожи Головы", "Архитектура Плотной Бороды"] : ["Classic Slick-backs", "Scalp Health Therapies", "Heavy Beard Architecture"]
    }
  ];

  const products: BoutiqueProduct[] = [
    {
      id: "pomade-obsidian",
      price: 38,
      category: "pomade",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=600&auto=format&fit=crop",
      name: language === "es" ? "Arcilla Moldeadora Mate Obsidiana" : language === "ru" ? "Матовая Глина для Укладки Obsidian" : "Matte Obsidian Styling Clay",
      description: language === "es" ? "Fijación fuerte durante todo el día con un acabado mate texturizado de brillo bajo. Formulada con arcilla mineral de bentonita para absorber grasa capilar." : language === "ru" ? "Сильная фиксация на весь день с идеальным низким блеском и текстурированным матовым финишем. Содержит минеральную бентонитовую глину для абсорбции излишней жирности." : "Strong all-day hold with a perfect low-shine, texturized matte finish. Formulated with mineral bentonite clay to absorb excess scalp oils."
    },
    {
      id: "beard-oud",
      price: 45,
      category: "oil",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop",
      name: language === "es" ? "Aceite de Barba con Oud Real" : language === "ru" ? "Масло для Бороды с Натуральным Удом" : "Royal Oud Infused Beard Oil",
      description: language === "es" ? "Aromatizado con cedro premium, oud de alta calidad y especias cálidas. Hidrata el vello grueso, calma la picazón de la piel facial y aporta un brillo saludable." : language === "ru" ? "Аромат премиального кедра, высококачественного уда и теплых специй. Смягчает жесткие волосы, увлажняет кожу лица и придает бороде здоровый благородный блеск." : "Scented with premium cedar, high-grade oud, and warm spice. Moisturizes coarse hair, hydrates itchy facial skin, and gives beard a healthy visual sheen."
    },
    {
      id: "skin-tonic",
      price: 32,
      category: "skincare",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop",
      name: language === "es" ? "Aftershave de Menta Fresca Hammam" : language === "ru" ? "Освежающий Лосьон После Бритья Hammam" : "Hammam Cool Mint Splash Aftershave",
      description: language === "es" ? "Con mentol refrescante, hamamelis premium y extracto de manzanilla romana para cerrar los poros, reduciendo instantáneamente la irritación y ardor del afeitado." : language === "ru" ? "Содержит охлаждающий ментол, премиальный гамамелис и успокаивающий экстракт ромашки для сужения пор, мгновенного снятия покраснения и жжения." : "Infused with cooling menthol, premium witch-hazel, and calming Roman chamomile extract to compress skin pores, instantly reducing redness and shave burn."
    },
    {
      id: "brush-badger",
      price: 75,
      category: "accessory",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop",
      name: language === "es" ? "Brocha de Afeitar de Tejon Silvertip" : language === "ru" ? "Артизанский Помазок Silvertip" : "Artisan Silvertip Shaving Brush",
      description: language === "es" ? "Brocha hecha a mano con fibras ultra suaves diseñadas para emular perfectamente el pelo de tejón plateado. Crea una espuma densa y lujosa." : language === "ru" ? "Помазок ручной работы с ультрамягкими волокнами, идеально имитирующими ворс серебристого барсука. Помогает взбить роскошную плотную пену." : "Handmade shave brush made with ultra-soft fibers designed to perfectly emulate silvertip hair. Lathers soap shaving creams with magnificent luxury volume."
    }
  ];

  const testimonials = [
    {
      id: "1",
      name: "David Sterling",
      location: language === "es" ? "Beverly Hills" : language === "ru" ? "Беверли-Хиллз" : "Beverly Hills",
      review: language === "es" ? "La mejor experiencia de aseo en Los Ángeles. El afeitado de Julian no es solo un servicio; es una obra maestra termoterapéutica y aromática. La atención al detalle es asombrosa." : language === "ru" ? "Лучший мужской уход в Лос-Анджелесе. Королевское бритье у Джулиана — не просто услуга, а термальный шедевр ароматерапии. Внимание к деталям поражает." : "The best grooming experience in Los Angeles. Julian's straight shave is not just a service; it is a thermal aromatherapy masterpiece. The attention to detail is mindblowing.",
      rating: 5,
      date: t("twoDaysAgo")
    },
    {
      id: "2",
      name: "Alec Baldwin II",
      location: language === "es" ? "Los Ángeles" : language === "ru" ? "Лос-Анджелес" : "Los Angeles",
      review: language === "es" ? "Sophia Chen es una artista. Pasó la mitad de la sesión detallando la transición de la barba y adaptándola a la forma de mi cráneo. Un santuario premium para el caballero moderno." : language === "ru" ? "София Чен — настоящий художник. Она уделила половину сеанса деликатному оформлению бороды под форму моего черепа. Настоящее премиум-убежище." : "Sophia Chen is an artist. She spent half the session detailing the beard transition and matching my skull shape. Truly a premium sanctuary for the modern gentleman.",
      rating: 5,
      date: t("oneWeekAgo")
    },
    {
      id: "3",
      name: "Robert Kenway",
      location: language === "es" ? "Santa Mónica" : language === "ru" ? "Санта-Моника" : "Santa Monica",
      review: language === "es" ? "La arcilla mate Obsidian es increíble, la compré en mi última sesión. Alym Barbershop supera las expectativas en cada visita." : language === "ru" ? "Матовая глина Obsidian просто невероятна, купил на прошлом сеансе. Барбершоп превосходит ожидания при каждом посещении." : "The Obsidian matte clay is incredible, bought it at my last session. Obsidian Barbershop exceeds expectations every single visit.",
      rating: 5,
      date: t("threeWeeksAgo")
    }
  ];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, services, barbers, products, testimonials }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
