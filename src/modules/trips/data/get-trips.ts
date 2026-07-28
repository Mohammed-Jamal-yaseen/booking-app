"use server";
import { db } from "@/lib/db";

export async function getTrips() {
  try {
    const journeys = await db.journey.findMany({
      include: { company: true, currency: true },
      orderBy: { travelDate: "desc" },
    });
    return { success: true, data: journeys };
  } catch {
    return { success: false, data: fallbackTrips };
  }
}

export async function getTripById(id: string) {
  try {
    const journey = await db.journey.findUnique({
      where: { id },
      include: { company: true, currency: true, bookings: true },
    });
    if (!journey) return { success: false, data: null };
    return { success: true, data: journey };
  } catch {
    return { success: false, data: null };
  }
}

const fallbackTrips = [
  {
    id: "1",
    originPlace: "صنعاء",
    destinationPlace: "عدن",
    travelDate: new Date("2025-06-15"),
    departureTime: new Date("2025-06-15T08:00:00"),
    arrivalTime: new Date("2025-06-15T14:00:00"),
    basePrice: 5000,
    totalSeats: 40,
    availableSeats: 15,
    journeyType: "BUS",
    company: { id: "1", name: "اليمنية للنقل", logo: "/assist/images/logo-10.jpg", rating: 4.5 },
  },
  {
    id: "2",
    originPlace: "صنعاء",
    destinationPlace: "تعز",
    travelDate: new Date("2025-06-15"),
    departureTime: new Date("2025-06-15T09:00:00"),
    arrivalTime: new Date("2025-06-15T12:00:00"),
    basePrice: 3000,
    totalSeats: 35,
    availableSeats: 8,
    journeyType: "AIRPLANE",
    company: { id: "2", name: "النقل الحديث", logo: "/assist/images/logo-10.jpg", rating: 4.2 },
  },
  {
    id: "3",
    originPlace: "عدن",
    destinationPlace: "المكلا",
    travelDate: new Date("2025-06-16"),
    departureTime: new Date("2025-06-16T07:00:00"),
    arrivalTime: new Date("2025-06-16T15:00:00"),
    basePrice: 7000,
    totalSeats: 40,
    availableSeats: 22,
    journeyType: "BUS",
    company: { id: "1", name: "اليمنية للنقل", logo: "/assist/images/logo-10.jpg", rating: 4.5 },
  },
];
