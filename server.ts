/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, GenerateVideosOperation } from "@google/genai";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded GoogleGenAI client to prevent startup failure if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is missing in environment variables.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Fallback high-quality responses if API key is not present or calls fail
const fallbackConsultations: Record<string, Record<string, any>> = {
  en: {
    oval: {
      recommendedCut: {
        name: "The Sleek Executive Pompadour Taper",
        description: "An classic style emphasizing proportion. Features medium length on top swept back with subtle side tapers to align with your balanced jawline.",
        suitability: "Oval faces are highly versatile. Maintaining hair swept backward highlights natural symettries without shortening your brow line."
      },
      recommendedBeard: {
        name: "Tailored Mid-Boxed Stubble",
        description: "Cleanly defined lines along the cheekbones with thin density. Keeps your jaw structure looking strong and clean."
      },
      stylingTips: [
        "Use Matte Obsidian Styling Clay on damp hair, and blow-dry upwards for natural vertical volume.",
        "Sweep hair slightly to the side to avoid over-lengthening the appearance of your forehead.",
        "Get tapers touched up every 2.5 weeks to keep the boundaries sharp and crisp."
      ],
      recommendedProducts: [
        { name: "Matte Obsidian Styling Clay", reason: "Supplies strong architectural volume with a sophisticated low-shine matte texture." },
        { name: "Hammam Cool Mint Splash Aftershave", reason: "Soothes neck pores after standard razor touch-ups on your sideburn tapers." }
      ]
    },
    round: {
      recommendedCut: {
        name: "The High-Volume Textured Crop with Mid-Fade",
        description: "Provides sharp structural angles on top, styled forward, while high-contrast skin fades along the temples draw the profile upwards.",
        suitability: "Adding top texture and taking sides ultra-tight visually elongates round faces, highlighting cheekbone shadow profiles."
      },
      recommendedBeard: {
        name: "The Angular Full Beard",
        description: "Trimmed in sharp, downward slanting cuts along the cheek line, and grown longer at the chin block to square-off the bottom profile."
      },
      stylingTips: [
        "Style top textured strands upwards and forwards with premium dry clay first thing in the morning.",
        "Avoid circle-beards as they exaggerate roundness; ensure cheek lines cut straight downwards from the ears.",
        "Keep the side-burn transition seamless to accentuate the fade's high-contrast angles."
      ],
      recommendedProducts: [
        { name: "Matte Obsidian Styling Clay", reason: "Delivers maximum texture on individual strands to separate top hair and hold height." },
        { name: "Royal Oud Infused Beard Oil", reason: "Adds thickness and weight to a full beard, keeping it lay-flat and neat along angular lines." }
      ]
    },
    square: {
      recommendedCut: {
        name: "The Classic Side-Swept Pomade Contour",
        description: "Medium length hair parted elegantly, styled sideways with a soft sheen pomade, using tapered side scissors for a traditional gent's look.",
        suitability: "Classic curves soften strong angular lines of square facial jaws without hiding your magnificent masculine facial bone structure."
      },
      recommendedBeard: {
        name: "The Tight Royale Goatee & Beard Stubble",
        description: "Stubble focused heavily around the chin and mustache, leaving sideboards lighter to highlight chin prominence."
      },
      stylingTips: [
        "Part hair directly in alignment with the arch of your eyebrow.",
        "Use a comb with medium pomade to keep the top hair soft and neatly aligned, preserving classy volume.",
        "Keep facial cheek lines natural to showcase your organic jaw width."
      ],
      recommendedProducts: [
        { name: "Artisan Silvertip Shaving Brush", reason: "Essential for creating massive thick lather and straight lines around goatee trims." },
        { name: "Hammam Cool Mint Splash Aftershave", reason: "Refreshes skin after detailing sharp lines around cheek and jaw angles." }
      ]
    },
    heart: {
      recommendedCut: {
        name: "The Textured Mid-Length Scissor Flow",
        description: "A soft flowcut leaving longer textured density at the upper-sides and neckline. Styled with subtle waxes to drop elegantly.",
        suitability: "Wider mid-sides fill out the visual volume around top corners of heart shape faces, bringing symmetry to a narrower, sharper chin line."
      },
      recommendedBeard: {
        name: "The Classic Full Sculpted Beard",
        description: "A thick stubble or full beard with extra volume around the chin sides to add visual mass and widen a thin lower jaw line."
      },
      stylingTips: [
        "Avoid high side fades which widen your forehead; choose a classic scissor-taper instead.",
        "Brush beard hairs outward and down with heavy beard oil to create a solid squared chin contour.",
        "Groom style with a wide-tooth comb for a relaxed organic look rather than stiff wax lines."
      ],
      recommendedProducts: [
        { name: "Royal Oud Infused Beard Oil", reason: "Provides absolute moisturization and density control for beard hairs to thicken jawlines." },
        { name: "Matte Obsidian Styling Clay", reason: "Works perfectly on light mid-length styling flows without weighing them down." }
      ]
    },
    oblong: {
      recommendedCut: {
        name: "Classic Short Side Taper with Low Messy Top",
        description: "Even-length scissor cut all over, with neat side tapers that hold clean natural flow, avoiding steep vertical hair volume.",
        suitability: "Keeping top volume low ensures your face profile is not elongated unnecessarily, maintaining perfect natural proportions."
      },
      recommendedBeard: {
        name: "The Stubble Heavy Cheek Box",
        description: "Full height cheek lines with rich uniform density. Adds horizontal width to balance taller vertical facial heights."
      },
      stylingTips: [
        "Stay away from tall quiffs or vertical pompous styles.",
        "Add light moisturizing spray or weak wax to guide hair swept forward or to the side.",
        "Keep whiskers along cheeks dense yet trimmed short, giving a clean, broad face appearance."
      ],
      recommendedProducts: [
        { name: "Hammam Cool Mint Splash Aftershave", reason: "Keeps skin soft after shaving clean neck bounds to emphasize stubble cheek height." },
        { name: "Royal Oud Infused Beard Oil", reason: "Nourishes check whiskers, keeping stubble healthy and soft to the touch." }
      ]
    }
  },
  es: {
    oval: {
      recommendedCut: {
        name: "Pompadour Ejecutivo con Degradado Suave",
        description: "Estilo imperial que destaca las proporciones. Cabello de longitud media peinado hacia atrás con degradado sutil en patillas para realzar la mandíbula ovalada.",
        suitability: "Los rostros ovalados disfrutan de simetría natural perfecta; barrer el cabello hacia atrás resalta esta geometría premium."
      },
      recommendedBeard: {
        name: "Barba Cortada de Precisión",
        description: "Líneas muy finas sobre los pómulos y patillas rebajadas."
      },
      stylingTips: [
        "Usa la Arcilla Obsidiana en cabello húmedo y seca hacia arriba.",
        "Define el marco del rostro cortando cada dos semanas.",
        "Peina ligeramente de lado para suavizar la línea de la frente."
      ],
      recommendedProducts: [
        { name: "Matte Obsidian Styling Clay", reason: "Brinda estructura volumétrica fuerte con un acabo mate sobrio." },
        { name: "Hammam Cool Mint Splash Aftershave", reason: "Disipa rojeces tras perfilar el cuello." }
      ]
    },
    round: {
      recommendedCut: {
        name: "Corte Texturizado con Degradado Medio",
        description: "Aporta ángulos visuales marcados arriba, peinado hacia el frente, con laterales al ras para estilizar los pómulos.",
        suitability: "La altura superior y laterales cortos alargan visualmente las facciones redondas, esculpiendo sombras excelentes."
      },
      recommendedBeard: {
        name: "Barba Esculpida Angular",
        description: "Perfilado en líneas rectas descendentes desde el lóbulo para cuadrar la barbilla."
      },
      stylingTips: [
        "Aplica arcilla seca frotando desde la raíz hacia las puntas.",
        "Evita perillas redondas que acentúen la circularidad.",
        "Mantén las patillas rebajadas para destacar el degradado."
      ],
      recommendedProducts: [
        { name: "Matte Obsidian Styling Clay", reason: "Fija con textura y elevación todo el día." },
        { name: "Royal Oud Infused Beard Oil", reason: "Suaviza las hebras gruesas para un peinado de fijación orgánica." }
      ]
    },
    square: {
      recommendedCut: {
        name: "Raya Lateral Clásica Contorneada",
        description: "Cabello medio con partición precisa, peinado de lado con pomada de brillo sutil para suavizar las facciones.",
        suitability: "Las curvas tradicionales equilibran la mandíbula cuadrada de fuerte carácter sin restar presencia masculina."
      },
      recommendedBeard: {
        name: "Barba de Candado Pulida",
        description: "Foco denso en bigote y mentón con pómulos limpios."
      },
      stylingTips: [
        "Traza la partición alineada con el arco natural de tu ceja.",
        "Usa peine fino con pomada para mantener la estructura impecable.",
        "Mantén el contorno de mejilla natural para presumir el ancho de mandíbula."
      ],
      recommendedProducts: [
        { name: "Artisan Silvertip Shaving Brush", reason: "Crea una espuma densa ideal para cortes limpios a navaja." },
        { name: "Hammam Cool Mint Splash Aftershave", reason: "Refresca inmediatamente la piel recién afeitada." }
      ]
    },
    heart: {
      recommendedCut: {
        name: "Corte de Tijera con Flujo Natural",
        description: "Corte suave y clásico que mantiene volumen orgánico en coronilla y nuca sin marcar degradados extremos.",
        suitability: "Los laterales con volumen compensan el ancho de la frente y suavizan la barbilla en punta."
      },
      recommendedBeard: {
        name: "Barba Completa de Densidad Media",
        description: "Volumen extra en los laterales del mentón para ensanchar visualmente la parte inferior de la boca."
      },
      stylingTips: [
        "Evita degradados laterales muy altos que ensanchen la frente.",
        "Cepilla la barba hacia afuera y abajo con aceite nutritivo.",
        "Usa peine de dientes anchos para una caída orgánica."
      ],
      recommendedProducts: [
        { name: "Royal Oud Infused Beard Oil", reason: "Restaura la elasticidad y rellena los huecos de la barba." },
        { name: "Matte Obsidian Styling Clay", reason: "Sostiene el flujo de hebras medias sin rigidez." }
      ]
    },
    oblong: {
      recommendedCut: {
        name: "Corte Corto Tradicional con Taper de Caída",
        description: "Estilo equilibrado con caída sutil, evitando alturas excesivas arriba que alarguen el perfil.",
        suitability: "Cortes con menos volumen en coronilla neutralizan la proporción alargada del rostro."
      },
      recommendedBeard: {
        name: "Barba de Mejilla Alta y Sólida",
        description: "Líneas de mejilla anchas y parejas para aportar amplitud horizontal al perfil facial."
      },
      stylingTips: [
        "Evita peinados de gran altura como jopos excesivos.",
        "Barre el cabello ligeramente hacia un costado o adelante.",
        "Rebaja las líneas del cuello semanalmente para mantener el orden."
      ],
      recommendedProducts: [
        { name: "Hammam Cool Mint Splash Aftershave", reason: "Sana los poros y calma la zona sensible de la garganta." },
        { name: "Royal Oud Infused Beard Oil", reason: "Hidrata cada vello para un brillo pulcro y uniforme." }
      ]
    }
  },
  ru: {
    oval: {
      recommendedCut: {
        name: "Классический Слик-Бэк Помпадур",
        description: "Императорский силуэт, подчеркивающий идеальные пропорции. Волосы средней длины зачесываются назад с мягким переходом у висков.",
        suitability: "Овальная форма лица гармонична по своей природе; открытый лоб делает акцент на естественной симметрии черт."
      },
      recommendedBeard: {
        name: "Изящно Очерченная Щетина",
        description: "Ровные графичные линии вдоль скул с легким заполнением объема."
      },
      stylingTips: [
        "Наносите матовую глину Obsidian на влажные волосы и сушите феном вверх.",
        "Направляйте укладку слегка набок для придания благородной небрежности.",
        "Выполняйте коррекцию контуров раз в 2 недели у вашего мастера."
      ],
      recommendedProducts: [
        { name: "Matte Obsidian Styling Clay", reason: "Обеспечивает безупречный объем и изысканный матовый финиш." },
        { name: "Hammam Cool Mint Splash Aftershave", reason: "Снимает раздражение после бритья шеи опасной бритвой." }
      ]
    },
    round: {
      recommendedCut: {
        name: "Текстурный Кроп с Увеличенным Объемом",
        description: "Геометрический кроп с укладкой вперед и высоким контрастным фейдом по бокам для оптического удлинения лица.",
        suitability: "Высокий объем сверху и максимально убранная длина по бокам вытягивают круглое лицо, создавая нужные тени."
      },
      recommendedBeard: {
        name: "Угловатая Мужественная Борода",
        description: "Четкие прямые линии щек с акцентом на подбородке для придания лицу квадратной формы."
      },
      stylingTips: [
        "Текстурируйте пряди глиной сухими руками, приподнимая волосы от корней.",
        "Откажитесь от круглых эспаньолок, визуально увеличивающих ширину щек.",
        "Следите за аккуратностью висков для сохранения четкости линий перехода."
      ],
      recommendedProducts: [
        { name: "Matte Obsidian Styling Clay", reason: "Надежно держит высоту прически и разделяет пряди в течение дня." },
        { name: "Royal Oud Infused Beard Oil", reason: "Делает жесткую бороду послушной для сохранения правильного реза." }
      ]
    },
    square: {
      recommendedCut: {
        name: "Классический Боковой Пробор с Помадой",
        description: "Укладка на один бок с благородным блеском легкой помады и классической тушевкой ножницами по краям.",
        suitability: "Мягкие закругленные линии укладки деликатно балансируют прямые углы массивной нижней челюсти джентльмена."
      },
      recommendedBeard: {
        name: "Эспаньолка и Островок на Подбородке",
        description: "Сосредоточение густоты у рта и усов, при котором скулы остаются выбритыми или покрытыми легкой щетиной."
      },
      stylingTips: [
        "Разделяйте пробор строго по линии наивысшей точки изгиба брови.",
        "Пользуйтесь частым деревянным гребнем для создания аккуратной гладкой текстуры.",
        "Сохраняйте естественную высоту щек, подчеркивая ширину вашей кости."
      ],
      recommendedProducts: [
        { name: "Artisan Silvertip Shaving Brush", reason: "Позволяет взбивать плотную устойчивую пену для идеально чистых линий." },
        { name: "Hammam Cool Mint Splash Aftershave", reason: "Освежает и мгновенно сужает поры после бритья шеи." }
      ]
    },
    heart: {
      recommendedCut: {
        name: "Текстурный Каскад Средней Длины",
        description: "Удлиненная стрижка с мягкой структурой волос по бокам, ниспадающими прядями и ровной линией затылка.",
        suitability: "Объемная укладка на висках компенсирует широкий лоб и уравновешивает заостренный книзу подбородок."
      },
      recommendedBeard: {
        name: "Классическая Плотная Борода",
        description: "Увеличенный объем волос по краям нижней челюсти для округления тонкого подбородка."
      },
      stylingTips: [
        "Избегайте ультракоротких висков, так как они зрительно расширяют лоб.",
        "Тщательно расчесывайте бороду вниз с питательным маслом.",
        "Причесывайте волосы расческой с редкими зубьями для непринужденного вида."
      ],
      recommendedProducts: [
        { name: "Royal Oud Infused Beard Oil", reason: "Интенсивно ухаживает за кожей и придает бороде густой здоровый вид." },
        { name: "Matte Obsidian Styling Clay", reason: "Прекрасно фиксирует естественные пряди средней длины без утяжеления." }
      ]
    },
    oblong: {
      recommendedCut: {
        name: "Классический Низкий Тейпер",
        description: "Сбалансированная стрижка ножницами по всей голове с низким аккуратным сужением висков, исключающим излишний верхний объем.",
        suitability: "Сдержанная высота прически не позволяет лицу казаться визуально вытянутым в вертикальной плоскости."
      },
      recommendedBeard: {
        name: "Широкая Горизонтальная Борода",
        description: "Плотные линии на скулах, добавляющие лицу необходимой горизонтальной ширины."
      },
      stylingTips: [
        "Обходите стороной высокие начесы, ирокезы и помпадуры.",
        "Укладывайте челку вперед или зачесывайте ее по диагонали набок.",
        "Промывайте и чешите бороду со смягчающим маслом дважды в день."
      ],
      recommendedProducts: [
        { name: "Hammam Cool Mint Splash Aftershave", reason: "Тонизирует шею после бритья нижних границ щетины." },
        { name: "Royal Oud Infused Beard Oil", reason: "Бережно питает волоски бороды, делая щетину благородной на ощупь." }
      ]
    }
  }
};

// API: Consultation Proxy Endpoint
app.post("/api/consultation", async (req, res) => {
  const { faceShape, hairType, stylePreference, additionalDetails, locale } = req.body;
  const currentLocale = (locale === "es" || locale === "ru") ? locale : "en";

  if (!faceShape || !hairType || !stylePreference) {
    res.status(400).json({ error: "Missing required profile preferences: faceShape, hairType, stylePreference." });
    return;
  }

  try {
    const ai = getGeminiClient();

    const prompt = `You are the master style director at a luxury Los Angeles high-end barbershop. Provide a tailormade hair and beard grooming consulting style plan in a JSON response.
Client profile:
- Face Shape: ${faceShape} (options available: oval, round, square, heart, oblong)
- Hair Type: ${hairType}
- Desired Style Archetype: ${stylePreference} (options: classic, modern, bold, artistic)
- Personal Client Details: ${additionalDetails || "None provided"}

CRITICAL REQUIREMENT:
Provide the ENTIRE response (all strings: recommendedCut name/description/suitability, recommendedBeard name/description, stylingTips, and recommendedProducts reasons) strictly in the following language/locale requested: ${currentLocale === "es" ? "Spanish (Español)" : currentLocale === "ru" ? "Russian (Русский)" : "English"}.
The language must be written in a high-end, premium, welcoming tone.

Provide the response in structured JSON matching this schema:
{
  "recommendedCut": {
    "name": "Bespoke Cut Name in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}",
    "description": "Exquisite explanation detailing look and shape structure in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}",
    "suitability": "Explain why this cut compliments their face shape and hair density in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}"
  },
  "recommendedBeard": {
    "name": "Luxury Beard Style Name in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}",
    "description": "How the beard should be shaped, tapered, or detailed in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}"
  },
  "stylingTips": [
    "Tip 1 in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}",
    "Tip 2 in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}",
    "Tip 3 in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}"
  ],
  "recommendedProducts": [
    {
      "name": "One of: Matte Obsidian Styling Clay, Royal Oud Infused Beard Oil, Hammam Cool Mint Splash Aftershave, Artisan Silvertip Shaving Brush",
      "reason": "Explain how this specific boutique product helps support the recommended style in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedCut: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                suitability: { type: Type.STRING },
              },
              required: ["name", "description", "suitability"],
            },
            recommendedBeard: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
              },
              required: ["name", "description"],
            },
            stylingTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            recommendedProducts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  reason: { type: Type.STRING },
                },
                required: ["name", "reason"],
              },
            },
          },
          required: ["recommendedCut", "recommendedBeard", "stylingTips", "recommendedProducts"],
        },
      },
    });

    const jsonText = response.text;
    if (jsonText) {
      const parsedData = JSON.parse(jsonText.trim());
      res.json(parsedData);
    } else {
      throw new Error("No text response from Gemini");
    }
  } catch (error: any) {
    // If key is missing or model call fails, provide premium predefined backup based on face shape
    console.warn("Using localized fallback grooming data. Reason:", error?.message || error);
    const shapeKey = faceShape.toLowerCase();
    const fallback = (fallbackConsultations[currentLocale] || fallbackConsultations.en)[shapeKey] || (fallbackConsultations[currentLocale] || fallbackConsultations.en).oval;
    res.json(fallback);
  }
});

// Helper function to resolve any model URL or path into base64 for Gemini multimodal input
async function getImageBase64AndMime(input: string, providedMime: string): Promise<{ base64: string; mimeType: string }> {
  // 1. If it's starting with http (external photo, such as Unsplash)
  if (input.startsWith("http://") || input.startsWith("https://")) {
    try {
      const res = await fetch(input);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const arrayBuffer = await res.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const mime = res.headers.get("content-type") || providedMime || "image/jpeg";
      return {
        base64: buffer.toString("base64"),
        mimeType: mime
      };
    } catch (err) {
      console.error("Failed to fetch image from URL:", input, err);
      throw err;
    }
  }

  // 2. If it's starting with src/ or assets/ or slash, resolve as a local relative file path
  // This is used for our custom preloaded user portrait template
  const isLocalPath = input.startsWith("/") || input.includes("assets/") || input.includes("src/");
  if (isLocalPath && !input.includes(";base64,")) {
    try {
      let cleanPath = input.split("?")[0]; // ignore query params if any
      if (cleanPath.startsWith("/")) {
        cleanPath = cleanPath.substring(1);
      }
      
      let fullPath = path.join(process.cwd(), cleanPath);
      
      // Secondary check: if running in compiled prod and path refers to bundles
      if (!fs.existsSync(fullPath)) {
        const fallbackProdPath = path.join(process.cwd(), "dist", cleanPath);
        if (fs.existsSync(fallbackProdPath)) {
          fullPath = fallbackProdPath;
        }
      }

      if (fs.existsSync(fullPath)) {
        const fileBuffer = fs.readFileSync(fullPath);
        let mime = "image/jpeg";
        if (cleanPath.endsWith(".png")) mime = "image/png";
        else if (cleanPath.endsWith(".webp")) mime = "image/webp";
        return {
          base64: fileBuffer.toString("base64"),
          mimeType: mime
        };
      } else {
        throw new Error(`File not found on local disk: ${fullPath}`);
      }
    } catch (err) {
      console.error("Failed to read local asset file:", input, err);
      throw err;
    }
  }

  // 3. Otherwise, assume it's already a standard raw base64 string
  return {
    base64: input,
    mimeType: providedMime || "image/jpeg"
  };
}

// API: Analyze Portrait Endpoint
app.post("/api/analyze-portrait", async (req, res) => {
  const { imageBase64, mimeType, locale } = req.body;
  const currentLocale = (locale === "es" || locale === "ru") ? locale : "en";

  if (!imageBase64) {
    res.status(400).json({ error: "Missing required image content." });
    return;
  }

  try {
    const ai = getGeminiClient();

    // Process input image into proper multimodal base64 string
    const { base64, mimeType: resolvedMimeType } = await getImageBase64AndMime(imageBase64, mimeType);

    const textPart = {
      text: `You are the chief art director and master face-structure engineer at a top-tier Beverly Hills luxury hair academy. 
Analyze this customer's portrait photo for hair design calibration. 

Tasks:
1. Detect their overall Face Shape structure (one of: Oval, Round, Square, Heart, Oblong - translated elegantly to the target language).
2. Write a tailored, luxury haircut recommendation description.
3. Provide a clear, physical, structural explanation of why this specific design suits their forehead lines, cheekbones, and jaw.
4. Categorize his face shape to match one of our signature styles: 'side-part', 'french-crop', 'pompadour', 'curly-shag', 'buzz-cut'.
5. Provide a comforting, refined 'barberVerdict' quote (e.g. "“This custom look celebrates your...”").

CRITICAL REQUIREMENT:
Provide the ENTIRE response (faceShape, haircutRecommendation, suitabilityExplanation, and barberVerdict) strictly in the following requested language: ${currentLocale === "es" ? "Spanish (Español)" : currentLocale === "ru" ? "Russian (Русский)" : "English"}.
The tone must be extremely elite, high-end, encouraging, and highly professional.

Provide the response in structured JSON matching this schema:
{
  "faceShape": "Face shape in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}",
  "haircutRecommendation": "Name of recommended cut in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}",
  "suitabilityExplanation": "Structural physical reasoning in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}",
  "suggestedHairStyle": "One of: 'side-part', 'french-crop', 'pompadour', 'curly-shag', 'buzz-cut'",
  "barberVerdict": "Director's warm quote in pure ${currentLocale === "es" ? "Spanish" : currentLocale === "ru" ? "Russian" : "English"}"
}`
    };

    const imagePart = {
      inlineData: {
        mimeType: resolvedMimeType,
        data: base64
      }
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [imagePart, textPart],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            faceShape: { type: Type.STRING },
            haircutRecommendation: { type: Type.STRING },
            suitabilityExplanation: { type: Type.STRING },
            suggestedHairStyle: { type: Type.STRING },
            barberVerdict: { type: Type.STRING },
          },
          required: ["faceShape", "haircutRecommendation", "suitabilityExplanation", "suggestedHairStyle", "barberVerdict"],
        }
      }
    });

    const jsonText = response.text;
    if (jsonText) {
      res.json(JSON.parse(jsonText.trim()));
    } else {
      throw new Error("Empty response from multi-modal analysis.");
    }
  } catch (error: any) {
    console.warn("Using localized fallback try-on data. Reason:", error?.message || error);
    // Provide a beautiful, rich fallback response matching expectations
    const fallbackResults: Record<string, any> = {
      en: {
        faceShape: "Balanced Oval Outline",
        haircutRecommendation: "The Sovereign Side Part with High Skin Taper",
        suitabilityExplanation: "An oval contour is highly versatile. Adding a clean side-part creates architectural asymmetry that accents your high cheek structures and balances your facial proportions.",
        suggestedHairStyle: "side-part",
        barberVerdict: "“This classic profile brings an immaculate precision and visual authority to your look.”"
      },
      es: {
        faceShape: "Contorno Ovalado Simétrico",
        haircutRecommendation: "Corte Distintivo con Raya Lateral y Acabado Medio",
        suitabilityExplanation: "Un contorno ovalado es sumamente versátil. Añadir una partición lateral nítida crea asimetría arquitectónica que acentúa los pómulos y equilibra los rasgos sutilmente.",
        suggestedHairStyle: "side-part",
        barberVerdict: "«Este perfil clásico aporta una precisión inmaculada y una presencia de gran autoridad en su mirada»."
      },
      ru: {
        faceShape: "Благородный Мужественный Овал",
        haircutRecommendation: "Классический Слик-Бэк с Деликатным Фейдом",
        suitabilityExplanation: "Овальная форма лица гармонична сама по себе. Строгий боковой пробор и убранный объем создают сильную визуальную асимметрию, подчеркивающую рельеф скул.",
        suggestedHairStyle: "side-part",
        barberVerdict: "«Классические линии укладки наделяют вас безупречной графичностью и сбалансированным силуэтом»."
      }
    };
    res.json(fallbackResults[currentLocale] || fallbackResults.en);
  }
});

// API: Chatbot Concierge Endpoint
app.post("/api/chat", async (req, res) => {
  const { messages, locale } = req.body;
  const currentLocale = (locale === "es" || locale === "ru") ? locale : "en";

  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: "Missing or invalid messages array." });
    return;
  }

  // Choose localized system instruction matching the customer segment
  const instructions: Record<string, string> = {
    en: "You are the premium digital concierge for Alym Barbershop, an elite luxury barbershop located at 123 Hart St, Los Angeles, CA. You speak with high-end warmth, ultimate class, and quiet confidence. Offer helpful guidance regarding our premium services (cuts, shaves, treatments), location on Hart Street, hours, and boutique care. If asked about contact details, email, social media, or phone, instruct them that they can reach us at abek31294@gmail.com, WhatsApp at (818) 245-2033, and follow our Instagram updates at @alymbarbershop. Keep responses brief, stylish, and highly polished.",
    es: "Eres el conserje digital de primera categoría de Alym Barbershop, una peluquería y barbería de lujo de élite ubicada en 123 Hart St, Los Ángeles, CA. Hablas con calidez refinada, máxima clase y sutil confianza. Ofrece orientación útil sobre nuestros servicios premium (cortes, afeitados, tratamientos), ubicación, horarios y cuidado personal. Si le preguntan por detalles de contacto, correo, teléfono o redes sociales, indique que pueden contactarnos en abek31294@gmail.com, WhatsApp al (818) 245-2033, y seguirnos en Instagram en @alymbarbershop. Mantén tus respuestas breves, elegantes y altamente refinadas.",
    ru: "Вы — элитный цифровой консьерж Alym Barbershop, легендарной премиальной парикмахерской на 123 Hart St, Лос-Анджелес, Калифорния. Вы общаетесь с исключительным гостеприимством, безупречным вкусом и уверенным спокойствием. Помогайте гостям по вопросам наших услуг (стрижки, бритье, уходы), адреса, графика и косметики. Если спрашивают контакты, почту, телефон или соцсети, сообщайте наш email abek31294@gmail.com, WhatsApp (818) 245-2033 и аккаунт в Instagram @alymbarbershop. Ответы должны быть лаконичными, изящными и высокопрофессиональными."
  };

  const sysInstruction = instructions[currentLocale] || instructions.en;

  try {
    const ai = getGeminiClient();

    // Map conversation history to GoogleGenAI SDK expected contents format
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: sysInstruction,
        temperature: 0.7,
      }
    });

    const reply = response.text;
    if (reply) {
      res.json({ reply: reply.trim() });
    } else {
      throw new Error("Empty response from Gemini.");
    }
  } catch (error: any) {
    console.warn("Using localized fallback concierge response. Reason:", error?.message || error);
    
    // Provide a localized, beautifully styled fallback message
    const lastUserMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";
    let fallbackReply = "";

    if (currentLocale === "es") {
      if (lastUserMessage.includes("precio") || lastUserMessage.includes("cost")) {
        fallbackReply = "Nuestros servicios de corte artesanal comienzan en $95. Los afeitados con espuma caliente tienen un valor de $75, ofreciendo siempre toallas aromáticas y un servicio inigualable de cortesía.";
      } else if (lastUserMessage.includes("horas") || lastUserMessage.includes("horario")) {
        fallbackReply = "Estamos a su disposición de lunes a sábado desde las 9:00 AM hasta las 8:00 PM. Descansemos los domingos para recargar energías.";
      } else {
        fallbackReply = "Bienvenido a Alym Barbershop. Nuestro conserje digital está preparando nuestra suite VIP, pero estamos siempre a su servicio para cortes de precisión y afeitados clásicos en 123 Hart St. ¿Cómo podemos asistirle hoy?";
      }
    } else if (currentLocale === "ru") {
      if (lastUserMessage.includes("цена") || lastUserMessage.includes("стоимост")) {
        fallbackReply = "Наш фирменный комплекс стрижки начинается от 95$. Традиционный ритуал бритья горячим хлопком — 75$. Все сеансы включают премиальный уход и комплиментарные напитки.";
      } else if (lastUserMessage.includes("время") || lastUserMessage.includes("часы")) {
        fallbackReply = "Мы открыты для вас с понедельника по субботу, с 9:00 до 20:00. Воскресенье — выходной день.";
      } else {
        fallbackReply = "Приветствуем в Alym Barbershop. Наш цифровой консьерж временно обновляет VIP-зал. Мы рады оказать вам лучший сервис на 123 Hart St. Чем я могу помочь вам в дизайне вашего стиля?";
      }
    } else {
      if (lastUserMessage.includes("price") || lastUserMessage.includes("cost") || lastUserMessage.includes("how much")) {
        fallbackReply = "Our artisanal haircuts begin at $95, and traditional hot-lather shaves are $75. Both services include aromatic hot towel treatments, premium styling pomades, and cold signature refreshments.";
      } else if (lastUserMessage.includes("hour") || lastUserMessage.includes("open") || lastUserMessage.includes("when")) {
        fallbackReply = "Alym Barbershop welcomes you Monday through Saturday, from 9:00 AM to 8:00 PM. We are closed on Sundays to restore our tools and vision.";
      } else if (lastUserMessage.includes("address") || lastUserMessage.includes("where") || lastUserMessage.includes("location")) {
        fallbackReply = "We are prominently located at 123 Hart St, Los Angeles, CA. Complimented with secure valet and parking directly at our front entrance.";
      } else {
        fallbackReply = "Welcome to Alym Barbershop. Our digital concierge is briefly preparing our premium styling stations. We are at your absolute service for master haircuts and barbershop experiences. How may we assist you today?";
      }
    }

    res.json({ reply: fallbackReply });
  }
});

// API: Generate Fused AI Photo (Imagen)
app.post("/api/generate-fused-photo", async (req, res) => {
  const { imageBase64, mimeType, hairstyleName } = req.body;

  if (!imageBase64) {
    res.status(400).json({ error: "Missing required image content for portrait synthesis." });
    return;
  }

  try {
    const ai = getGeminiClient();
    const style = hairstyleName || "high-end hairstyle";
    
    // Construct rich photorealistic prompt for Imagen
    const prompt = `A pristine ultra-realistic high-end closeup studio portrait photography of a person featuring a professional ${style} styled haircut. Perfect symmetrical hair alignment, natural strands texture, shot on 85mm lens, luxury barbershop studio backdrop with dramatic soft volumetric lighting. Sharp details, cinematic masterpiece.`;

    const response = await ai.models.generateImages({
      model: "imagen-3.0-generate-002",
      prompt: prompt,
      config: {
        numberOfImages: 1,
        aspectRatio: "3:4",
        outputMimeType: "image/jpeg",
      },
    });

    const base64Image = response.generatedImages?.[0]?.image?.imageBytes;
    if (base64Image) {
      res.json({ imageBase64: `data:image/jpeg;base64,${base64Image}` });
    } else {
      throw new Error("Empty image response from Imagen");
    }
  } catch (error: any) {
    console.warn("Imagen generation failed:", error?.message || error);
    res.status(500).json({
      error: error?.message || "Failed to create photorealistic AI portrait fusion.",
      isFallbackRequired: true,
    });
  }
});

// API: Generate AI Video (Veo)
app.post("/api/generate-video", async (req, res) => {
  const { imageBase64, mimeType, prompt, aspectRatio } = req.body;

  if (!imageBase64) {
    res.status(400).json({ error: "Missing required image content for video production." });
    return;
  }

  try {
    const ai = getGeminiClient();
    const { base64, mimeType: resolvedMimeType } = await getImageBase64AndMime(imageBase64, mimeType);

    // Call Veo model for high quality video generation
    const response = await ai.models.generateVideos({
      model: "veo-3.1-lite-generate-preview",
      prompt: prompt || "Cinematic close-up portrait with pristine lighting, subtle head turn, showcase professional styling and lookbook details, 4k masterclass realism",
      image: {
        imageBytes: base64,
        mimeType: resolvedMimeType,
      },
      config: {
        numberOfVideos: 1,
        resolution: "720p",
        aspectRatio: aspectRatio || "9:16",
      }
    });

    res.json({ operationName: response.name });
  } catch (error: any) {
    console.warn("AI Video generation initialization failed:", error?.message || error);
    res.status(500).json({
      error: error?.message || "Failed to initialize AI Video generation.",
      isFallbackRequired: true,
    });
  }
});

// API: Poll AI Video Status
app.post("/api/video-status", async (req, res) => {
  const { operationName } = req.body;

  if (!operationName) {
    res.status(400).json({ error: "Missing operationName for status polling." });
    return;
  }

  try {
    const ai = getGeminiClient();
    const op = new GenerateVideosOperation();
    op.name = operationName;

    const updated = await ai.operations.getVideosOperation({ operation: op });
    res.json({
      done: updated.done,
      error: updated.error,
      metadata: updated.metadata,
    });
  } catch (error: any) {
    console.error("Failed to fetch video operation status:", error);
    res.status(500).json({ error: error?.message || "Failed to poll video status." });
  }
});

// API: Download/Stream AI Video
app.post("/api/video-download", async (req, res) => {
  const { operationName } = req.body;

  if (!operationName) {
    res.status(400).json({ error: "Missing operationName for file download." });
    return;
  }

  try {
    const ai = getGeminiClient();
    const op = new GenerateVideosOperation();
    op.name = operationName;

    const updated = await ai.operations.getVideosOperation({ operation: op });
    const uri = updated.response?.generatedVideos?.[0]?.video?.uri;

    if (!uri) {
      res.status(404).json({ error: "Video file download URL is not ready or expired." });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const videoRes = await fetch(uri, {
      headers: { "x-goog-api-key": apiKey || "" },
    });

    if (!videoRes.ok) {
      throw new Error(`Failed to stream video from Google cloud repository: ${videoRes.statusText}`);
    }

    res.setHeader("Content-Type", "video/mp4");
    
    // Express pipe integration helper
    const reader = videoRes.body?.getReader();
    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
      res.end();
    } else {
      throw new Error("Unable to pipe readable stream from cloud.");
    }
  } catch (error: any) {
    console.error("Failed to pipe/download generated video:", error);
    res.status(500).json({ error: error?.message || "Failed to download generated video." });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "alive", timestamp: new Date().toISOString() });
});

async function startServer() {
  // Vite integration in development mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Statics for production build
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Premium Barbershop Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
