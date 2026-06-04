/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  duration: number; // in minutes
  price: number;
  description: string;
  category: "hair" | "shave" | "treatment" | "combo";
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialty: string[];
  rating: number;
  reviewsCount: number;
  avatar: string;
}

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: string;
  barberId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  notes?: string;
  createdAt: string;
  status: "confirmed" | "cancelled";
}

export interface ConsultationRequest {
  faceShape: string;
  hairType: string;
  stylePreference: string;
  additionalDetails?: string;
}

export interface ConsultationResponse {
  recommendedCut: {
    name: string;
    description: string;
    suitability: string;
  };
  recommendedBeard: {
    name: string;
    description: string;
  };
  stylingTips: string[];
  recommendedProducts: Array<{
    name: string;
    reason: string;
  }>;
}
