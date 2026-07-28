"use server";
import { db } from "@/lib/db";

export async function getJourneySeats(journeyId: string) {
  try {
    const journey = await db.journey.findUnique({
      where: { id: journeyId },
      include: {
        seats: { orderBy: { seatNumber: "asc" } },
        company: { select: { name: true, logo: true } },
      },
    });
    if (!journey) return { success: false, error: "الرحلة غير موجودة" };
    return { success: true, data: journey };
  } catch {
    return { success: false, error: "حدث خطأ" };
  }
}
