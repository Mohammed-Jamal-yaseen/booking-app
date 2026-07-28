"use server";
import { db } from "@/lib/db";

export async function searchJourneys(from: string, to: string, date: string, type: "BUS" | "AIRPLANE") {
  try {
    const searchDate = new Date(date);
    const nextDay = new Date(searchDate);
    nextDay.setDate(nextDay.getDate() + 1);

    const journeys = await db.journey.findMany({
      where: {
        originPlace: { contains: from },
        destinationPlace: { contains: to },
        journeyType: type,
        travelDate: {
          gte: searchDate,
          lt: nextDay,
        },
        isPublished: true,
      },
      include: {
        company: { select: { name: true, logo: true, rating: true } },
        _count: { select: { bookings: true } },
      },
      orderBy: { departureTime: "asc" },
    });

    return { success: true, data: journeys };
  } catch (error) {
    console.error("Search error:", error);
    return { success: false, data: [], error: "حدث خطأ أثناء البحث" };
  }
}
