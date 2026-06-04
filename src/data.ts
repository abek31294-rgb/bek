/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Barber } from "./types";

export const SERVICES: Service[] = [
  {
    id: "sig-cut",
    name: "The Signature Cut",
    duration: 45,
    price: 85,
    description: "Tailored luxury precision cut, revitalizing hot towel, scalp massage, custom pomade styling and neck-shave clean-up.",
    category: "hair"
  },
  {
    id: "royal-shave",
    name: "The Royal Straight-Razor Shave",
    duration: 60,
    price: 95,
    description: "Pre-shave essential oils, thick lather, double hot towels, absolute skin hydration, straight-razor shave, face massage, and ice tonic.",
    category: "shave"
  },
  {
    id: "exec-treatment",
    name: "The Executive Experience",
    duration: 105,
    price: 165,
    description: "The complete grooming ritual. Combined Signature Cut and Royal Straight-Razor Shave paired with an aromatherapy steam facial and active skin mask.",
    category: "combo"
  },
  {
    id: "beard-detail",
    name: "The Artisan Beard Detailing",
    duration: 30,
    price: 55,
    description: "Precision razor-lining, volumetric shape architecture, premium beard oil moisturizing treatment, finished with hot towel therapy.",
    category: "shave"
  },
  {
    id: "scalp-therapy",
    name: "Imperial Charcoal Scalp Therapy",
    duration: 30,
    price: 60,
    description: "Active detoxifying charcoal scrub, intense hot steam therapy, deep custom essential oil massage, and conditioning formulation to fortify roots.",
    category: "treatment"
  },
  {
    id: "classic-trim",
    name: "The Standard Taper & Styling",
    duration: 30,
    price: 65,
    description: "A fast yet uncompromising groom. Side cleanup, taper, hair washing and basic pomade styling.",
    category: "hair"
  }
];

export const BARBERS: Barber[] = [
  {
    id: "julian-v",
    name: "Julian Vance",
    role: "Master Barber & Stylist Director",
    bio: "With over 12 years of bespoke grooming experience in Milan and Beverly Hills, Julian specializes in classic, high-structure mid-century cuts and precision razor linework.",
    specialty: ["Executive Pompadours", "Straight-Razor Hot Shaves", "Scissor Mastery"],
    rating: 4.9,
    reviewsCount: 342,
    avatar: "JV"
  },
  {
    id: "sophia-c",
    name: "Sophia Chen",
    role: "Senior Artisanal Groomer",
    bio: "Educated in London and renowned in LA's artistic circles, Sophia merges modern texture-centric fades with clean minimalist beard shaping to design perfect modern silhouettes.",
    specialty: ["Modern Skin Fades", "Beard Sculpting", "Textured Crop Cuts"],
    rating: 5.0,
    reviewsCount: 289,
    avatar: "SC"
  },
  {
    id: "marcus-k",
    name: "Marcus King",
    role: "Senior Classic Barber",
    bio: "Marcus has sculpted hair and beards for high-profile clients from NY to LA for a decade. He brings a deep focus to scalp health, retro tapers, and therapeutic face shaving.",
    specialty: ["Classic Slick-backs", "Scalp Health Therapies", "Heavy Beard Architecture"],
    rating: 4.8,
    reviewsCount: 418,
    avatar: "MK"
  }
];

export interface BoutiqueProduct {
  id: string;
  name: string;
  price: number;
  description: string;
  category: "pomade" | "oil" | "skincare" | "accessory";
  rating: number;
  image: string;
}

export const PRODUCTS: BoutiqueProduct[] = [
  {
    id: "pomade-obsidian",
    name: "Matte Obsidian Styling Clay",
    price: 38,
    description: "Strong all-day hold with a perfect low-shine, texturized matte finish. Formulated with mineral bentonite clay to absorb excess scalp oils.",
    category: "pomade",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "beard-oud",
    name: "Royal Oud Infused Beard Oil",
    price: 45,
    description: "Scented with premium cedar, high-grade oud, and warm spice. Moisturizes coarse hair, hydrates itchy facial skin, and gives beard a healthy visual sheen.",
    category: "oil",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "skin-tonic",
    name: "Hammam Cool Mint Splash Aftershave",
    price: 32,
    description: "Infused with cooling menthol, premium witch-hazel, and calming Roman chamomile extract to compress skin pores, instantly reducing redness and shave burn.",
    category: "skincare",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "brush-badger",
    name: "Artisan Silvertip Shaving Brush",
    price: 75,
    description: "Handmade shave brush made with ultra-soft fibers designed to perfectly emulate silvertip hair. Lathers soap shaving creams with magnificent luxury volume.",
    category: "accessory",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop"
  }
];

export const TESTIMONIALS = [
  {
    id: "1",
    name: "David Sterling",
    location: "Beverly Hills",
    review: "The best grooming experience in Los Angeles. Julian's straight shave is not just a service; it is a thermal aromatherapy masterpiece. The attention to detail is mindblowing.",
    rating: 5,
    date: "2 days ago"
  },
  {
    id: "2",
    name: "Alec Baldwin II",
    location: "Los Angeles",
    review: "Sophia Chen is an artist. She spent half the session detailing the beard transition and matching my skull shape. Truly a premium sanctuary for the modern gentleman.",
    rating: 5,
    date: "1 week ago"
  },
  {
    id: "3",
    name: "Robert Kenway",
    location: "Santa Monica",
    review: "The Obsidian matte clay is incredible, bought it at my last session. Obsidian Barbershop exceeds expectations every single visit.",
    rating: 5,
    date: "3 weeks ago"
  }
];
